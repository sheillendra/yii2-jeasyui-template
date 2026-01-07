window.yii.easyui = (function ($) {
    var hosts = {};
    var maintabEl;
    var maintab;
    var mainMask = $('.main-mask');
    var globalError = $('#global-error');

    /**
     * 
     * @param function getNavigationByTab
     * @param function selectNavigationByTab
     * @param function selectNavigationFirstTime
     * @param function createTabFirstTime
     * @return {undefined}
     */
    var initMainTab = function (getNavigationByTab, selectNavigationByTab, selectNavigationFirstTime, createTabFirstTime) {
        maintab.tabs({
            fit: true,
            border: !1,
            onSelect: function (t, i) {
                maintabOnSelect(t, i, getNavigationByTab, selectNavigationByTab);
            },
            onUnselect: function (t, i) {

            },
            onAdd: function (title, index) {
                maintabEl
                    //.tabs-header
                    .children[0]
                    //.tabs-wrap
                    .children[2]
                    //ul.tabs
                    .children[0]
                    //li
                    .children[index]
                    //a.tabs-inner
                    .children[0].onmousedown = function () {
                        clickTab(this, title, index, getNavigationByTab, selectNavigationByTab);
                        return false;
                    };

                updateFirstTabClosableState();
                runTabInit();
            },
            onLoad: function (panel) {
                runTabInit();
            },
            onClose: function (t, i) {
                updateFirstTabClosableState();
            }
        });

        //pemilihan navigasi pertama kali
        if (yii.easyui.tabOptions && yii.easyui.tabOptions.title) {
            //jika selectedNav tidak ada di navigation, seperti profile dll
            //pending, pake cara ini pembuatan gridview ada masaalah
            //coba lihat config yang dibuat denagn cara normal dan pake di sini
            //supaya ketahuan mana config yang harus ada
            yii.easyui.createTab(yii.easyui.tabOptions, yii.easyui.selectedNav);
            yii.easyui.hideMainMask();
            delete yii.easyui.tabOptions;
        } else {
            var navSelected = selectNavigationFirstTime(yii.easyui.selectedNav);
            if (navSelected !== undefined && navSelected) {
                createTabFirstTime(navSelected);
            } else {
                yii.easyui.hideMainMask();
                yii.easyui.onDialog = true;
                $.messager.alert('Error', yii.easyui.t.navigationNotFound + ' : ' + yii.easyui.selectedNav, 'error', () => { yii.easyui.onDialog = false; });
            }
        }
        return true;
    };

    var clickTab = function (_this, title, index, getNavigationByTab, selectNavigationByTab) {
        if (!_this.parentElement.classList.contains('tabs-selected')) {
            var li = _this.parentElement.parentElement.children;
            for (var i = 0; i < li.length; i++) {
                if (li[i].classList.contains('tabs-selected')) {
                    li[i].classList.remove('tabs-selected');
                }
            }
            _this.parentElement.classList.add('tabs-selected');

            // mencari index yang sekarang, karena param index akan 
            // tidak sesuai kalau ada yang dihapus
            var liIndex = 0;
            for (var i = 0; i < li.length; i++) {
                if (li[i].classList.contains('tabs-selected')) {
                    liIndex = i;
                }
            }
            var tabPanels = li[0].parentElement.parentElement.parentElement.nextSibling.children;
            for (var i = 0; i < li.length; i++) {
                if (!tabPanels[i].hidden) {
                    tabPanels[i].style.display = 'none';
                }
            }
            tabPanels[liIndex].style.display = 'block';

            maintabOnSelect(title, index, getNavigationByTab, selectNavigationByTab);
        }
    };

    var runTabInit = function () {
        if (yii.easyui.tabInit !== undefined && typeof yii.easyui.tabInit === 'function') {
            yii.easyui.tabInit();
            yii.easyui.tabInit = function () {
                return;
            };
        }
    };

    var maintabOnSelect = function (t, i, getNavigationByTab, selectNavigationByTab) {
        var tab = maintab.tabs('getTab', i) || maintab.tabs('getTab', t);
        var options = tab.panel('options');
        if (options.href) {
            window.history.replaceState('', t, decodeURIComponent(options.href));
        } else if (options.data && options.data.url) {
            window.history.replaceState('', t, decodeURIComponent(options.data.url));
        }
        document.title = t;
        selectNavigationByTab(getNavigationByTab(options.data.nav));
    };

    /**
     * Jika tab cuma satu, tombol close di tab tidak muncul
     * @return {Boolean}
     * @since v2.0.0
     */
    var updateFirstTabClosableState = function () {
        var tabs = maintab.find('.tabs-header .tabs li');
        var firstTab = $(tabs[0]);
        var closeTab = firstTab.find('.tabs-close');
        var tabsTitle = firstTab.find('.tabs-title');
        var tabsPTool = firstTab.find('.tabs-p-tool');
        if (tabs.length > 1) {
            closeTab.show();
            tabsTitle.css('padding-right', '20px').addClass('tabs-closable');
            tabsPTool.attr('style', '');
        } else {
            closeTab.hide();
            tabsTitle.css('padding-right', '9px').removeClass('tabs-closable');
            tabsPTool.css('right', '5px');
        }
        return true;
    };

    var initNavigationTree = function () {
        yii.easyui.navigation.tree({
            lines: false,
            data: yii.easyui.navItem,
            onClick: function (node) {
                if (node.attributes && node.attributes.url) {
                    yii.easyui.showMainMask();
                    var tabOptions = {
                        title: node.attributes.title || node.text,
                        href: node.attributes.url,
                        iconCls: node.iconCls
                    };
                    if (typeof node.attributes.params === 'function') {
                        tabOptions.queryParams = node.attributes.params();
                    } else if (typeof node.attributes.params === 'object') {
                        tabOptions.queryParams = node.attributes.params;
                    }
                    yii.easyui.createTab(tabOptions, node.id);
                } else if (node.href) {
                    window.location = node.href;
                }

            },
            onSelect: function (node) {
                if (node.children) {
                    yii.easyui.navigation.tree('expand', node.target);
                } else {
                    let parent = yii.easyui.navigation.tree('getParent', node.target);
                    if (parent && parent.state === 'closed') {
                        yii.easyui.navigation.tree('expand', parent.target);
                    }
                }
            },
        });

        initMainTab(function (id) {
            return yii.easyui.navigation.tree('find', id);
        }, function (nav) {
            //select tree
            if (nav) {
                yii.easyui.navigation.tree('select', nav.target);
            }
        }, function (navSelected) {
            //selectNavigationFirstTime for tree
            return yii.easyui.navigation.tree('find', navSelected) || yii.easyui.northUserMenu.menu('getItem', document.getElementById(navSelected));
        }, function (navSelected) {
            //createTabFirstTime for tree
            var localOptions = {
                title: navSelected.text || navSelected.attributes.title,
                iconCls: navSelected.iconCls
            };
            if (yii.easyui.tabOptions && yii.easyui.tabOptions.content) {
                localOptions.content = yii.easyui.tabOptions.content;
                if (localOptions.data === undefined) {
                    localOptions.data = {};
                }
                localOptions.data.url = navSelected.attributes.url;
                yii.easyui.hideMainMask();
            } else {
                localOptions.href = navSelected.attributes.url;
            }
            yii.easyui.createTab(localOptions, navSelected.id);
        });
    };

    var initNavigationAccordion = function () {
        yii.easyui.navigation.accordion({
            border: !1,
            fit: !0
        });

        var createAccordionContent = function (itemNav, accordion, parentText) {
            var content = '';
            parentText = parentText || '';
            if (parentText) {
                parentText += ' - ';
            }
            itemNav.title = accordion;
            if (itemNav.children) {
                $.each(itemNav.children, function (k, v) {
                    if (v.children) {
                        content += createAccordionContent(v, accordion, parentText + v.text);
                    } else {
                        content += '<a data-accordion="' + itemNav.title +
                            '" id="' + v.id +
                            '" data-icon="' + v.iconCls +
                            '" data-url="' + v.attributes.url +
                            '" data-tabtitle="' + (v.attributes.title || v.text);
                        if (v.attributes.params) {
                            content += '" data-params="' + v.attributes.params;
                        }

                        content += '" class="nav-btn">' + parentText + v.text + '</a>';
                    }
                });
            } else {
                content += '<a data-accordion="' + itemNav.title +
                    '" id="' + itemNav.id +
                    '" data-icon="' + itemNav.iconCls +
                    '" data-url="' + itemNav.attributes.url +
                    '" data-tabtitle="' + (itemNav.attributes.title || itemNav.text) +
                    '" class="nav-btn">' + itemNav.text + '</a>';
            }
            return content;
        };

        $.each(yii.easyui.navItem, function (k, v) {
            if (v.visible === undefined || v.visible) {
                v.content = createAccordionContent(v, v.text);
                if (v.children === undefined) {
                    delete v.id;
                }
                yii.easyui.navigation.accordion('add', v);
            }
        });

        $.each($('.nav-btn'), function (k, v) {
            $(v).linkbutton({
                toggle: !0,
                group: 'g1',
                iconCls: v.dataset.icon,
                onClick: function () {
                    yii.easyui.showMainMask();
                    var tabOptions = {
                        title: v.dataset.tabtitle,
                        href: v.dataset.url,
                        iconCls: v.dataset.icon
                    };

                    if (v.dataset.params) {
                        var params;
                        eval('params = ' + v.dataset.params);
                        if (typeof params === 'function') {
                            tabOptions.queryParams = params();
                        } else if (typeof params === 'object') {
                            tabOptions.queryParams = params;
                        }
                    }
                    yii.easyui.createTab(tabOptions, v.id);
                }
            });
        });

        initMainTab(function (id) {
            return document.getElementById(id);
        }, function (nav) {
            document.getElementById('nav-profile').classList.remove('l-btn-selected');
            if (nav !== undefined && nav && !nav.classList.contains('l-btn-selected')) {
                yii.easyui.navigation.find('.l-btn-selected').removeClass('l-btn-selected');
                nav.classList.add('l-btn-selected');
                yii.easyui.navigation.accordion('select', nav.dataset.accordion);
            }
        }, function (navSelected) {
            //selectNavigationFirstTime for accordion
            return document.getElementById(navSelected);
        }, function (navSelected) {
            //createTabFirstTime

            //if triger from usermenu
            if (navSelected.dataset.tabtitle === undefined) {
                var itemUserMenu = yii.easyui.northUserMenu.menu('getItem', navSelected)
                navSelected.dataset.tabtitle = itemUserMenu.text,
                    navSelected.dataset.icon = itemUserMenu.iconCls,
                    navSelected.dataset.url = itemUserMenu.attributes.url
            }

            var options = {
                title: navSelected.dataset.tabtitle,
                iconCls: navSelected.dataset.icon
            };
            if (yii.easyui.tabOptions && yii.easyui.tabOptions.content) {
                options.content = yii.easyui.tabOptions.content;
                if (options.data === undefined) {
                    options.data = {};
                }
                options.data.url = navSelected.dataset.url;
                yii.easyui.hideMainMask();
            } else {
                options.href = navSelected.dataset.url;
            }

            yii.easyui.createTab(options, yii.easyui.selectedNav);
        });

    };

    var ajaxOnProcess = {};
    var refAjax = function (callback, refName, data = {}, idName = 'id', textName = 'text') {
        if (ajaxOnProcess[refName]) {
            yii.easyui.ajax.queueCallback[refName].push(callback);
            return;
        }

        ajaxOnProcess[refName] = 1;
        $.ajax({
            url: yii.easyui.getHost('app'),
            data: yii.easyui.ajaxAuthToken(data),
            dataType: 'json',
            success: function (res) {
                yii.easyui.ref[refName] = {};
                yii.easyui.refResultById[refName] = {};
                $.each(res, function (k, v) {
                    yii.easyui.ref[refName][v[idName]] = v[textName];
                    yii.easyui.refResultById[refName][v[idName]] = v;
                });
                yii.easyui.refResult[refName] = res;
                callback(yii.easyui.ref[refName], res);

                if (yii.easyui.ajax.queueCallback[refName] && yii.easyui.ajax.queueCallback[refName].length) {
                    var runningHistory = [];
                    $.each(yii.easyui.ajax.queueCallback[refName], function (k, v) {
                        let vAsString = v.toString();
                        if (runningHistory.includes(vAsString) === false) {
                            v(yii.easyui.ref[refName], res);
                        }
                        runningHistory.push(vAsString);
                    });
                }
                ajaxOnProcess[refName] = 0;
            },
            error: function (xhr) {
                return yii.easyui.ajaxError(xhr, function (r) {
                    if (r) {
                        refAjax(callback, refName, data, idName, textName);
                    } else {
                        ajaxOnProcess[refName] = 0;
                    }
                });
            }
        });
    };

    var getRef = function (refName, key, callback = () => { }) {
        if (!key) {
            return '';
        }
        if (yii.easyui.ref[refName]) {
            return yii.easyui.ref[refName][key];
        } else {
            if (yii.easyui.ajax.map[refName]) {
                if (ajaxOnProcess[refName]) {
                    yii.easyui.ajax.queueCallback[refName].push(callback);
                } else {
                    yii.easyui.ajax.map[refName](callback);
                }
            }
            return '';
        }
    };

    var itemRefDropdown = function (refName, options) {
        options = $.extend({
            valueField: 'id',
            textField: 'text',
        }, options);

        var res = [];
        $.each(yii.easyui.ref[refName], function (k, v) {
            var item = {};
            item[options.valueField] = k;
            item[options.textField] = v;
            item.fullData = yii.easyui.refResultById[refName] ? yii.easyui.refResultById[refName][k] : null;
            res.push(item);
        });
        options.data = res;
        return options;
    };

    var renderRefDropdown = function (refName, element, callback = function () { }, options) {
        options = $.extend({
            width: 300,
            label: yii.easyui.refLabel[refName],
            labelPosition: 'top',
            panelHeight: 'auto',
            panelMaxHeight: 300,
            icons: [
                {
                    iconCls: 'icon-clear',
                    handler: function (e) {
                        element.combobox('clear').combobox('textbox').focus();
                    }
                }, {
                    iconCls: 'icon-reload',
                    handler: function (e) {
                        yii.easyui.ref[refName] = undefined;
                        refDropdown(refName, element, callback, options);
                    }
                }
            ],
            onChange: function (value) {
                if (value) {
                    element.combobox('getIcon', 0).css('visibility', 'visible')
                } else {
                    element.combobox('getIcon', 0).css('visibility', 'hidden')
                }
            },
            onLoadSuccess: function () {
                if (element.combobox('getValue')) {
                    element.combobox('getIcon', 0).css('visibility', 'visible');
                } else {
                    element.combobox('getIcon', 0).css('visibility', 'hidden');
                }
            }
        }, options);

        element.combobox(itemRefDropdown(refName, options));
        callback();
    };

    var refDropdown = function (refName, element, callback, options = {}) {
        if (yii.easyui.ref[refName]) {
            renderRefDropdown(refName, element, callback, options);
        } else {
            yii.easyui.ajax.map[refName](function () {
                renderRefDropdown(refName, element, callback, options);
            });
        }
    };

    var ajaxRequest = (options) => {
        yii.easyui.showMainMask(options.ignoreMainMask);
        options.dataForm = options.dataForm || {};
        $.ajax({
            url: yii.easyui.ajaxAuthToken(options.data, true),
            type: options.type || 'GET',
            dataType: options.dataType || 'json',
            data: options.dataForm,
            success: function (res, status, xhr) {
                yii.easyui.hideMainMask(options.ignoreMainMask);

                if (res !== undefined) {
                    if (res.redirect !== undefined) {
                        window.location = res.redirect;
                    }

                    if (res.message !== undefined && res.message !== '' && options.showSuccessMessage) {
                        yii.easyui.onDialog = true;
                        $.messager.alert(options.title || 'Info', res.message, 'info', () => { yii.easyui.onDialog = false; });
                    }
                }

                if (typeof options.callback === 'function') {
                    options.callback(res);
                }
            },
            error: function (xhr) {
                yii.easyui.hideMainMask(options.ignoreMainMask);
                return yii.easyui.ajaxError(xhr, function (r) {
                    if (r) {
                        ajaxRequest(options);
                    }
                });
            }
        });
    };

    return {
        isActive: false,
        westContent: '',
        northContent: '',
        centerContent: '',
        southContent: '',
        locale: 'id-ID',
        currency: 'IDR',
        afterInitMainLayout: [],
        afterInitAppLayout: [],
        appContainer: undefined,
        northUserMenu: undefined,
        init: function () {
            $(document).ajaxComplete((e, xhr) => {
                let token = xhr.getResponseHeader('X-Csrf-Token');
                if (token) {
                    yii.setCsrfToken(yii.getCsrfParam(), token);
                }
            });
            if (yii.easyui.errorName) {
                yii.easyui.hideMainMask();
                yii.easyui.onDialog = true;
                $.messager.alert(yii.easyui.errorName, yii.easyui.errorMessage, 'error', function () {
                    yii.easyui.onDialog = false;
                    window.location = yii.easyui.homeUrl;
                });
                return false;
            }

            /**
             * tampilkan indicator setelah klik link dan 
             * data dari server belum diterima, biar lebih frendly
             * 
             * @param {type} e
             * @return {undefined}
             */
            window.onbeforeunload = function (e) {
                yii.easyui.showMainMask();
            };

            $('body').layout({
                fit: !0,
                border: !1
            }).layout('add', {
                region: 'north',
                content: yii.easyui.navbarContent,
                collapsible: !1,
                border: !1,
                height: 47
            }).layout('add', {
                region: 'west',
                width: 50,
                collapsible: !1,
                border: !1,
                content: yii.easyui.leftRailContent
            }).layout('add', {
                region: 'center',
                border: !1,
                content: '<div id="app-container"></div>'
            });

            yii.easyui.afterInitMainLayout.forEach((v) => { v(); });

            yii.easyui.appContainer = $('#app-container').layout({
                fit: !0,
                border: !1
            });

            if (yii.easyui.northContent) {
                yii.easyui.appContainer.layout('add', {
                    region: 'north',
                    height: 40,
                    border: !1,
                    content: yii.easyui.northContent
                });
            }

            yii.easyui.appContainer.layout('add', {
                //title: yii.easyui.westTitle,
                region: 'west',
                iconCls: yii.easyui.westIcon,
                split: !0,
                width: 200,
                content: yii.easyui.westContent,
                hideExpandTool: true,
                collapsedSize: 0,
                hideCollapsedContent: !0,
                onCollapse: function () {
                    yii.easyui.cookie.set('west-collapsed', 1);
                },
                onExpand: function () {
                    yii.easyui.cookie.set('west-collapsed', 0);
                }
            }).layout('add', {
                region: 'south',
                content: yii.easyui.southContent,
                border: !1
            }).layout('add', {
                region: 'center',
                content: yii.easyui.centerContent
            });

            yii.easyui.afterInitAppLayout.forEach((v) => { v(); });

            yii.easyui.navigation = $('#navigation');
            maintabEl = document.getElementById('maintab');
            maintab = $(maintabEl);
            if (yii.easyui.sidebarPlugin === 'tree') {
                initNavigationTree();
            } else {
                initNavigationAccordion();
            }

            for (const [key, value] of Object.entries(yii.easyui.flashMessage)) {
                $.messager.show({
                    msg: value,
                    showType: 'show',
                    title: key,
                    timeout: 0,
                });
            }
            delete yii.easyui.northContent;
            delete yii.easyui.westContent;
            delete yii.easyui.southContent;
            delete yii.easyui.centerContent;

            delete yii.easyui.selectedNav;
            delete yii.easyui.errorName;
            delete yii.easyui.errorMessage;
        },
        getTabHeader: function (title) {
            var li = maintabEl
                //.tabs-header
                .children[0]
                //.tabs-wrap
                .children[2]
                //ul.tabs
                .children[0]
                //li
                .children;
            for (var i = 0; i < li.length; i++) {
                if (li[i].children[0].children[0].innerText === title) {
                    return li[i];
                }
            }

            return null;
        },
        createTab: function (options, nav) {

            if (window.innerWidth < 1281 || ~~(yii.easyui.cookie.get('west-collapsed'))) {
                yii.easyui.appContainer.layout('collapse', 'west');
            }

            var existsTab = yii.easyui.getTabHeader(options.title);
            if (existsTab) {
                clickTab(
                    existsTab.children[0],
                    options.title,
                    null,
                    function () {
                        return false;
                    },
                    function () {
                        return false;
                    }
                );

                //fungsi select bawaannya sangat lambat karena me-resize semua
                //element, diganti dengan clickTab di atas
                //maintab.tabs('select', options.title);

                //hide dari click accordion
                yii.easyui.hideMainMask();
            } else {
                if (options.data === undefined) {
                    options.data = {};
                }
                options.closable = true;
                options.data.nav = nav;
                options.onLoadError = function (xhr) {
                    var tab = maintab.tabs('getSelected');
                    if (xhr.readyState === 0) {
                        yii.easyui.hideMainMask();
                        yii.easyui.onDialog = true;
                        $.messager.confirm('Error', yii.easyui.t.connectionErrorRetryNow, function (value) {
                            yii.easyui.onDialog = false;
                            if (value) {
                                yii.easyui.showMainMask();
                                tab.panel('refresh');
                            } else {
                                var localOptions = tab.panel('options');
                                localOptions.content = yii.easyui.t.connectionError;
                                localOptions.data.url = localOptions.href;
                                delete localOptions.href;
                                maintab.tabs('update', { tab: tab, options: localOptions });
                            }
                            return;
                        });
                    } else {
                        var localOptions = tab.panel('options');
                        localOptions.content = xhr.responseText;
                        localOptions.data.url = localOptions.href;
                        delete localOptions.href;
                        maintab.tabs('update', { tab: tab, options: localOptions });
                        yii.easyui.hideMainMask();
                    }
                };

                if (options.tools === undefined) {
                    options.tools = [
                        {
                            iconCls: 'icon-mini-refresh',
                            handler: function () {
                                var tabOwner = this.parentElement.parentElement;
                                if (tabOwner.classList.contains('tabs-selected')) {
                                    var tab = maintab.tabs('getSelected');
                                    var tabOptions = tab.panel('options');
                                    if (tabOptions.href) {
                                        tab.panel('refresh');
                                    } else {
                                        tab.panel('refresh', tabOptions.data.url);
                                    }
                                }
                            }
                        }
                    ];
                }
                maintab.tabs('add', options);
            }
        },
        maintabEl: function () {
            return maintabEl;
        },
        maintab: function () {
            return maintab;
        },
        setHost: function (application, host) {
            hosts[application] = host;
        },
        getHost: function (application) {
            return hosts[application];
        },
        ajax: {
            request: (options) => {
                if (options.prompt !== undefined) {
                    options.data = options.data || {};
                    yii.easyui.onDialog = true;
                    $.messager.prompt(options.title || 'Prompt', options.prompt, function (r) {
                        yii.easyui.onDialog = false;
                        if (r) {
                            options.data[options.promptName] = r;
                            ajaxRequest(options);
                        }
                    });
                } else if (options.confirm !== undefined) {
                    yii.easyui.onDialog = true;
                    $.messager.confirm(options.confirm.title || 'Confirm', (options.confirm.question || 'Are you sure to do it') + '?', function (r) {
                        if (r) {
                            yii.easyui.onDialog = false;
                            ajaxRequest(options);
                        }
                    });
                } else {
                    ajaxRequest(options);
                }
            },
            delete: (options) => {
                yii.easyui.onDialog = true;
                $.messager.confirm('Delete', 'Are you sure to delete ' + options.text + '?', function (r) {
                    yii.easyui.onDialog = false;
                    if (r) {
                        options.type = 'DELETE';
                        ajaxRequest(options);
                    }
                });
            },
            map: {},
            queueCallback: {},
            ref: function (callback, refName, data, idName, textName) {
                return refAjax(callback, refName, data, idName, textName);
            },
        },
        activeAjax: function (route, id, data, title, reloadCallback, reload) {
            if (reload === undefined) {
                reload = true;
            }
            yii.easyui.showMainMask();
            $.ajax({
                url: yii.easyui.ajaxAuthToken({
                    r: route,
                    id: id
                }, true),
                type: 'POST',
                data: data,
                success: function (res) {
                    if (reload) {
                        reloadCallback();
                    }
                    yii.easyui.hideMainMask();
                    if (res.message !== undefined) {
                        yii.easyui.onDialog = true;
                        $.messager.alert(title || yii.easyui.t.message, res.message, res.success ? 'info' : 'error', () => { yii.easyui.onDialog = false; });
                    }
                },
                error: function (xhr) {
                    yii.easyui.hideMainMask();
                    yii.easyui.ajaxError(xhr, function (r) {
                        if (r) {
                            activeAjax(route, id, data, title, reloadCallback, reload);
                        }
                    });
                }
            });
        },
        ajaxAuthToken: (params, queryParam) => {
            params = params || {};
            var token = window.localStorage.getItem('token');
            if (token) {
                params['access-token'] = window.localStorage.getItem('token');
                if (queryParam) {
                    return yii.easyui.getHost('app') + '?' + $.param(params);
                }
                return params;
            }
            return yii.handleAction($('<a href="' + yii.easyui.logoutUrl + '" data-method="post"></a>'));
        },
        /**
         * example :
         *  error: function (xhr) {
         *      return yii.easyui.ajaxError(xhr, function (res) {
         *          if (res) {
         *              return dailySales(route, load);
         *          }
         *          return false;
         *      });
         *  }
         *  
         * @param {object} xhr
         * @param {function} fn callback of confirm if true
         * @return {undefined}
         */
        ajaxError: function (xhr, fn, message) {
            yii.easyui.hideMainMask();
            fn = fn || function () {
                return false;
            };
            message = message || yii.easyui.t.tryAgain;
            var opt = {
                cancel: yii.easyui.t.close,
                ok: message,
                fn: fn
            };

            if (xhr.readyState === 0) {
                opt.title = yii.easyui.t.connectionError;
                opt.msg = yii.easyui.t.connectionIsRefused;

            } else if (xhr.status === 401) {
                //masalah biasanya token dibrowser sudah hilang, tapi session di
                //web masih login.
                yii.handleAction($('<a href="' + yii.easyui.logoutUrl + '" data-method="post"></a>'));
                return;
            } else if (xhr.status === 403) {
                yii.handleAction($('<a href="' + yii.easyui.logoutUrl + '" data-method="post"></a>'));
                return;
            } else {
                if (typeof xhr.responseJSON === 'object') {
                    if (xhr.responseJSON.name) {
                        opt.title = xhr.responseJSON.name;
                        opt.msg = xhr.responseJSON.message;
                        if (xhr.responseJSON.file) {
                            opt.msg += ' file: ' + xhr.responseJSON.file + ' line: ' + xhr.responseJSON.line;
                        }
                    } else {
                        yii.easyui.onDialog = true;
                        return $.messager.alert(xhr.statusText, xhr.responseJSON[0].message, 'error', () => { yii.easyui.onDialog = false; });
                    }
                } else {
                    opt.title = xhr.statusText + ' (#' + xhr.status + ')';
                    opt.msg = xhr.responseText;
                }
            }
            $.messager.confirm(opt);
        },
        showError: function (e) {
            var content = e.responseText !== undefined ? e.responseText : e;
            if (typeof content === 'object') {
                var temp = [];
                $.each(content, function (k, v) {
                    temp.push(v);
                });
                content = temp.join(', ');
            }
            globalError.dialog({
                title: 'Error',
                modal: true,
                minWidth: 300,
                minHeight: 200,
                maxWidth: window.innerWidth - 50,
                maxHeight: window.innerHeight - 50,
                content: content
            });
        },
        ref: {
            statusActive: { 0: 'Not Active', 1: 'Active' },
            statusUser: { 0: 'Deleted', 9: 'Not Active', 10: 'Active' },
            boolean: { 0: 'No', 1: 'Yes' },
            gender: { 1: 'Male', 2: 'Female', 3: 'Non Biner', 4: 'Other' },
            maritalStatus: { 1: 'Single', 2: 'Married', 3: 'Divorced', 4: 'Widowed', 5: 'Separated' },
        },
        refLabel: {
            statusActive: 'Activity',
            statusUser: 'User Status',
            boolean: 'Boolean',
            gender: 'Gender',
            maritalStatus: 'Marital Status',
        },
        refResult: {},
        refResultById: {},
        getRef: function (refName, key, callback) {
            return getRef(refName, key, callback);
        },
        refDropdown: function (refName, element, callback, options = {}) {
            return refDropdown(refName, element, callback, options);
        },
        booleanDropdown: function (element, options) {
            return refDropdown('boolean', element, () => { }, $.extend({
                panelHeight: 'auto',
                editable: false
            }, options));
        },
        formatter: {
            ref: (refName, fieldName) => {
                return (value, row, index) => {
                    if (fieldName) {
                        return yii.easyui.getRef(refName, row[fieldName]);
                    }
                    return yii.easyui.getRef(refName, value);
                };
            },
            currency: function (value, row, index) {
                if (value >= 0) {
                    return Intl.NumberFormat(yii.easyui.locale, { style: 'currency', currency: yii.easyui.currency }).format(value);
                }
                return 0;

            },
            datetime: function (value, row, index) {
                if (value >= 0) {
                    let dateObject = new Date(value * 1000);
                    return dateObject.toLocaleDateString() + ' ' + dateObject.toLocaleTimeString();
                }
                return 0;

            },
        },
        parser: {
            currency: function (value, row, index) {
                if (value && value.replace !== undefined) {
                    return value.replace(/[^0-9.-]+/g, "");
                }
                return value;
            },
        },
        // dateBoxFormatter: function (date) {
        //     var y = date.getFullYear();
        //     var m = date.getMonth() + 1;
        //     var d = date.getDate();
        //     //return y+'-'+(m<10?('0'+m):m)+'-'+(d<10?('0'+d):d);
        //     return (d < 10 ? ('0' + d) : d) + '-' + (m < 10 ? ('0' + m) : m) + '-' + y;
        // },
        // dateBoxParser: function (s) {
        //     if (!s) {
        //         return new Date();
        //     }
        //     var ss = (s.split('-'));
        //     var y = parseInt(ss[0], 10);
        //     var m = parseInt(ss[1], 10);
        //     var d = parseInt(ss[2], 10);
        //     if (!isNaN(y) && !isNaN(m) && !isNaN(d)) {
        //         return new Date(d, m - 1, y);
        //     } else {
        //         return new Date();
        //     }
        // },
        editor: {
            ref: function (refName, options, callback = () => { }) {
                if (yii.easyui.ref[refName]) {
                    return {
                        type: 'combobox',
                        options: itemRefDropdown(refName, options)
                    }
                } else {
                    yii.easyui.ajax.map[refName](callback);
                }
            },
            readOnly: function (options) {
                return $.extend({
                    type: 'textbox',
                    options: {
                        readonly: true,
                        multiline: false
                    }
                }, options);
            },
        },
        filter: {
            ref: function (dgEl, fieldName, refName, options = {}) {
                return {
                    field: fieldName,
                    type: 'combobox',
                    options: itemRefDropdown(
                        refName,
                        $.extend({
                            panelHeight: 'auto',
                            panelMaxHeight: 300,
                            onChange: function (value, oldValue) {
                                if (typeof value === 'number') {
                                    dgEl.datagrid('addFilterRule', {
                                        field: fieldName,
                                        op: 'equal',
                                        value: value
                                    });
                                    dgEl.datagrid('doFilter');
                                }
                            },
                            icons: [
                                {
                                    iconCls: 'icon-clear',
                                    handler: function (e) {
                                        $(e.data.target).combobox('clear');
                                        dgEl.datagrid('removeFilterRule', fieldName);
                                        return dgEl.datagrid('doFilter');
                                    }
                                }
                            ],
                        }, options)
                    ),
                };
            },
            /**
             * 
             * @param {object} dgEl
             * @param {string} field
             * @param {string} op operator: 
             *        nofilter
             *        contains          : LIKE
             *        equal             : =
             *        notequal          : !=
             *        beginwith
             *        endwith           
             *        less              : <
             *        lessorequal       : <=
             *        greater           : >
             *        greaterorequal    : >=
             *        
             * @param {bool} insensitive
             * @param {string} type optional
             * @param {string || object} event optional
             * @param {object} isDate optional
             * @return {appapp.appAnonym$14.default.filter.appAnonym$25}
             */
            customize: function (dgEl, field, op, insensitive, type = 'textbox', event = 'onChange', isDate) {
                if (typeof event === 'object') {
                    var options = event;
                } else {
                    var options = {};
                    options[event] = function (value) {
                        if (value === '') {
                            dgEl.datagrid('removeFilterRule', field);
                        } else {
                            var rule = {
                                field: field,
                                op: op,
                                value: value
                            };

                            if (insensitive) {
                                rule.insensitive = true;
                            }

                            if (isDate) {
                                rule.is_date = true;
                            }

                            dgEl.datagrid('addFilterRule', rule);
                        }
                        dgEl.datagrid('doFilter');
                    };
                    options.icons = [
                        {
                            iconCls: 'icon-clear',
                            handler: function (e) {
                                $(e.data.target)[type]('clear');
                            }
                        }
                    ];
                }
                return {
                    field: field,
                    type: type,
                    options: options
                };
            }
        },
        /**
         * 
         * @param {*} items 
         * @param {*} myMenu 
         * @param {*} current 
         * @returns 
         */
        createMenu: function (items, myMenu, current) {
            let parentItem = {};
            let menuButtonText = '';
            items.forEach(v => {
                if (v.parent !== undefined) {
                    if (parentItem[v.parent] === undefined) {
                        parentItem[v.parent] = myMenu.menu('findItem', v.parent);
                    }
                    if (parentItem[v.parent]) {
                        v.parent = parentItem[v.parent].target;
                    } else {
                        return false;
                    }
                }

                if (current && ((v.id != undefined && v.id == current) || current === v.text)) {
                    menuButtonText = v.text;
                    v.iconCls = 'icon-ok';
                }
                myMenu.menu('appendItem', v);
            });

            return menuButtonText;
        },
        defaults: {
            validatebox: {
                minLength: function () {
                    if ($.fn.validatebox.defaults.rules.minLength === undefined) {
                        $.fn.validatebox.defaults.rules.minLength = {
                            validator: function (value, param) {
                                return value.length >= param[0];
                            },
                            message: 'Please enter at least {0} characters.'
                        };
                    }
                },
                equals: function () {
                    if ($.fn.validatebox.defaults.rules.equals === undefined) {
                        $.fn.validatebox.defaults.rules.equals = {
                            validator: function (value, param) {
                                return value === $(param[0]).val();
                            },
                            message: 'Field do not match.'
                        };
                    }
                }
            },
            pagination: {
                displayMsg: function (msg) {
                    msg = msg || '{from} - {to} of {total}';
                    if (msg === 'reset') {
                        msg = 'Displaying {from} to {to} of {total} items';
                    }
                    $.fn.pagination.defaults.displayMsg = msg;
                },
                last: function () {
                    $.fn.pagination.defaults.last = {};
                }
            }
        },
        defaultDgOptions: {
            fit: !0,
            striped: !0,
            border: !1,
            method: 'get',
            rownumbers: !0,
            pagination: !0,
            checkOnSelect: !1,
            selectOnCheck: !1,
            singleSelect: !0,
            emptyMsg: 'No Records Found',
            onLoadSuccess: function (data) {
                $(this).datagrid('selectRow', 0);
                yii.easyui.hideMainMask();
            },
            onLoadError: function (e) {
                yii.easyui.hideMainMask();
            }
        },
        /**
         * 
         * @param {boolean} ignore digunakan karena ada keadaan bisa digunakan atau tidak 
         */
        showMainMask: function (ignore = false) {
            if (ignore === false) {
                mainMask.css('display', 'block');
            }
        },
        hideMainMask: function (ignore = false) {
            if (ignore === false) {
                mainMask.css('display', 'none');
            }
        },
        cookie: {
            set: function (name, value, days, path) {
                days = days || 1;
                path = path || '';
                var expires = '';
                if (days) {
                    var date = new Date();
                    date.setTime(date.getTime() + (days * 86400000)); //24 * 60 * 60 * 1000
                    expires = "; expires=" + date.toGMTString();
                }
                document.cookie = name + "=" + value + expires + "; path=/" + path;
            },
            get: function (name) {
                var nameEQ = name + "=";
                var ca = document.cookie.split(';');
                for (var i = 0; i < ca.length; i++) {
                    var c = ca[i];
                    while (c.charAt(0) === ' ')
                        c = c.substring(1, c.length);
                    if (c.indexOf(nameEQ) === 0)
                        return c.substring(nameEQ.length, c.length);
                }
                return null;
            },
            delete: function (name, path) {
                yii.easyui.cookie.set(name, "", -1, path);
            }
        },
        requiredSelectedRow: function (dg) {
            let row = dg.datagrid('getSelected');
            if (row) {
                return row;
            }
            yii.easyui.onDialog = true;
            $.messager.alert(yii.easyui.t.warning, yii.easyui.t.noSelectedData, 'warning', () => { yii.easyui.onDialog = false; });
            return false;
        },
        requiredCheckedRow: function (dg) {
            let rows = dg.datagrid('getChecked');
            if (rows.length > 0) {
                return rows;
            }
            yii.easyui.onDialog = true;
            $.messager.alert(yii.easyui.t.warning, yii.easyui.t.noSelectedData, 'warning', () => { yii.easyui.onDialog = false; });
            return false;
        },
        t: {
            close: 'Close',
            connectionError: 'Connection error',
            connectionErrorRetryNow: 'Connection error, retry now?',
            connectionIsRefused: 'Connection is refused',
            message: 'Message',
            navigationNotFound: 'Navigation not found',
            noSelectedData: 'No selected data',
            noCheckedData: 'No checked data',
            tryAgain: 'Try Again',
            warning: 'Warning',
        },
        setCsrfToken: function (_meta) {
            let csrfParam = yii.getCsrfParam();
            yii.setCsrfToken(csrfParam, _meta[csrfParam]);
        },
        errorCode: {
            23514: 'Not allowed a value in CHECK table, re entry data with valid value'
        },
        /**
         * Handle value from submit respons, usually error respon
         * @param {*} data respon data
         * @param {*} callback function will running after check
         * @returns no return
         */
        afterSubmit: function (data, callback = () => { }, errorCallback = () => { yii.easyui.onDialog = false; }) {
            try {
                res = JSON.parse(data);
            } catch (e) {
                yii.easyui.hideMainMask();
                yii.easyui.onDialog = true;
                $.messager.alert('Application', '<div style="max-height:300px;">' + data + '</div>', 'error', errorCallback());
                return;
            }

            if (res[0] !== undefined && res[0].message !== undefined) {
                yii.easyui.onDialog = true;
                $.messager.alert(res[0].field, yii.easyui.utils.objectToString(res[0].message), 'error', errorCallback());
                return;
            }

            if (res.success !== undefined) {
                if (res.success == 0) {
                    yii.easyui.onDialog = true;
                    res.msgType = res.msgType || 'error';
                    $.messager.alert(res.title, yii.easyui.utils.objectToString(res.message), res.msgType, errorCallback());
                    return;
                } else {
                    if (res.title) {
                        $.messager.alert(res.title, res.message, 'info', callback(res));
                    }
                }
            }

            if (res.message && res.code && res.name) {
                yii.easyui.onDialog = true;
                $.messager.alert(res.name, yii.easyui.errorCode[res.code] || 'Contact administrator', 'error', errorCallback());
                return;
            }

            if (res.code === 0) {
                yii.easyui.onDialog = true;
                $.messager.alert(res.name, res.message, 'error', errorCallback());
                return;
            }

            callback(res);
        },
        utils: {
            objectToString: (obj) => {
                if (Array.isArray(obj)) {
                    return obj.join(', ');
                } else if (typeof obj === 'object') {
                    let arr = [];
                    for (const [key, value] of Object.entries(obj)) {
                        arr.push(`${key}: ${value}`);
                    }
                    return arr.join(', ');
                } else {
                    return obj;
                }
            }
        },
        authDialogUsername: null,
        authDialogPassword: null,
        authDialog: null,
        showAuthDialog: (title = 'Authenctication', btnText = 'Save', btnHandler = () => { }, onCloseHandler = () => { yii.easyui.onDialog = false; }) => {
            yii.easyui.onDialog = true;

            if (yii.easyui.authDialog) {
                yii.easyui.authDialog.dialog('open');
                yii.easyui.authDialogUsername.textbox('setValue', null);
                yii.easyui.authDialogPassword.textbox('setValue', null);
                yii.easyui.authDialogUsername.textbox('textbox').focus();
            } else {
                let content = $('<div style="padding: 10px;"></div>');
                yii.easyui.authDialog = $('<div></div>').dialog({
                    title: title,
                    modal: true,
                    height: 240,
                    width: 340,
                    buttons: [
                        {
                            text: btnText,
                            handler: btnHandler,
                        }
                    ],
                    content: content,
                    onClose: onCloseHandler
                });

                yii.easyui.authDialogUsername = $('<input name="username" style="border: none"/>');
                content.append(yii.easyui.authDialogUsername);
                yii.easyui.authDialogUsername.textbox({
                    label: 'Username',
                    labelPosition: 'top',
                    width: 300,
                    //validType: ['maxLength[255]'],
                    required: true,
                });

                yii.easyui.authDialogPassword = $('<input name="password" style="border: none"/>');
                content.append(yii.easyui.authDialogPassword);
                yii.easyui.authDialogPassword.passwordbox({
                    label: 'Password',
                    labelPosition: 'top',
                    width: 300,
                    //validType: ['maxLength[255]'],
                    required: true,
                });


                yii.easyui.authDialogUsername.textbox('textbox').on('keydown', function (event) {
                    const val = $(this).val();
                    if (event.keyCode === 13 && val.length > 0) {
                        yii.easyui.authDialogPassword.passwordbox('textbox').focus();
                        event.preventDefault();
                    }
                });

                yii.easyui.authDialogPassword.passwordbox('textbox').on('keydown', function (event) {
                    const val = $(this).val();
                    if (event.keyCode === 13 && val.length > 0) {
                        btnHandler();
                        event.preventDefault();
                    }
                });
            }
        },
        flashMessage: {},
        onDialog: false,
        navigation: null,
    };
})(window.jQuery);

$.extend($.fn.datagrid.methods, {
    resetSort: function (jq, param) {
        return jq.each(function () {
            var state = $.data(this, 'datagrid');
            var opts = state.options;
            var dc = state.dc;
            var header = dc.header1.add(dc.header2);
            header.find('div.datagrid-cell').removeClass('datagrid-sort-asc datagrid-sort-desc');
            param = param || {};
            opts.sortName = param.sortName;
            opts.sortOrder = param.sortOrder || 'asc';
            if (opts.sortName) {
                var names = opts.sortName.split(',');
                var orders = opts.sortOrder.split(',');
                for (var i = 0; i < names.length; i++) {
                    var col = $(this).datagrid('getColumnOption', names[i]);
                    header.find('div.' + col.cellClass).addClass('datagrid-sort-' + orders[i]);
                }
            }
            $(this).datagrid('reload');
        })
    },
    columnPriority: function (jq) {
        return jq.each(function () {
            var widths = [320, 480, 640, 800, 960, 1120];
            var dg = $(this);
            var opts = dg.datagrid('options');
            var onResize = dg.datagrid('getPanel').panel('options').onResize;
            dg.datagrid('getPanel').panel('options').onResize = function (width, height) {
                var width = $(this).panel('panel').outerWidth();
                var priority = getPriority(width);
                var fields = dg.datagrid('getColumnFields', true).concat(dg.datagrid('getColumnFields'));
                for (var i = 0; i < fields.length; i++) {
                    var col = dg.datagrid('getColumnOption', fields[i]);
                    if (col.priority && col.priority > priority) {
                        dg.datagrid('hideColumn', fields[i]);
                    } else {
                        dg.datagrid('showColumn', fields[i]);
                    }
                }
                onResize.call(this, width, height);
            }

            function getPriority(width) {
                for (var i = 0; i < widths.length; i++) {
                    if (width < widths[i]) {
                        return i;
                    }
                }
                return widths.length;
            }
            $(this).datagrid('resize');
        });
    }
});

$.extend($.fn.datebox.defaults, {
    formatter: function (date) {
        return [
            date.getFullYear(),
            (date.getMonth() + 1).toString().padStart(2, '0'),
            date.getDate().toString().padStart(2, '0')
        ].join('-');
    },
    parser: function (s) {
        if (!s) { return new Date(); }
        var dateFormat = s.split('-');
        var date = new Date(dateFormat[0], dateFormat[1] - 1, dateFormat[2]);
        return date;
    }
});

$.extend($.fn.datetimebox.defaults, {
    formatter: function (date) {
        var s1 = [
            date.getFullYear(),
            (date.getMonth() + 1).toString().padStart(2, '0'),
            date.getDate().toString().padStart(2, '0')
        ].join('-');
        var s2 = [
            date.getHours().toString().padStart(2, '0'),
            date.getMinutes().toString().padStart(2, '0'),
            date.getSeconds().toString().padStart(2, '0')
        ].join(':');
        return s1 + ' ' + s2;
    },
    parser: function (s) {
        if (!s) { return new Date(); }
        var dt = s.split(' ');
        var dateFormat = dt[0].split('-');
        var timeFormat = dt[1].split(':');
        var date = new Date(dateFormat[0], dateFormat[1] - 1, dateFormat[2]);
        if (dt.length > 1) {
            date.setHours(timeFormat[0]);
            date.setMinutes(timeFormat[1]);
            date.setSeconds(timeFormat[2]);
        }
        return date;
    }
});

/**
 * 
 * @param {String} value
 * @param {Array} param ini dibutuhkan untuk message juga
 * @returns Object
 */
var prepareEqualDate = function (value, param) {
    let d1;
    if (param[0] == undefined) {
        d1 = new Date();
        param[0] = $.fn.datebox.defaults.formatter(d1);
    } else {
        d1 = $.fn.datebox.defaults.parser($(param[0]).val());
    }

    let d2 = $.fn.datebox.defaults.parser(value);

    return {
        d1: d1,
        d2: d2
    };
};

$.extend($.fn.validatebox.defaults.rules, {
    /**
     * compare to today
     *    validType: ['dateLessEqual[]']
     * 
     * compare to other field
     *    validType: ['#start-date']
     */
    dateLessEqual: {
        validator: function (value, param) {
            var d = prepareEqualDate(value, param);
            return d.d2 <= d.d1;
        },
        message: 'Date must before or equal with {0}.'
    },
    dateMoreEqual: {
        validator: function (value, param) {
            var d = prepareEqualDate(value, param);
            return d.d2 >= d.d1;
        },
        message: 'Date must after or equal with {0}'
    },
    minLength: {
        validator: function (value, param) {
            if (param[1] === undefined) {
                return value.length >= param[0];
            } else {
                //untuk node nya tree, dimana valuenya adalah array
                return param[0].length >= param[1];
            }
        },
        message: 'Please enter at least {0} characters.'
    },
    maxLength: {
        validator: function (value, param) {
            if (param[1] === undefined) {
                return value.length <= param[0];
            } else {
                //untuk node nya tree, dimana valuenya adalah array
                return param[0].length <= param[1];
            }
        },
        message: 'Please enter at most {0} characters.'
    },
    validDate: {
        validator: function (value) {
            var date = $.fn.datebox.defaults.parser(value);
            var s = $.fn.datebox.defaults.formatter(date);
            return s === value;
        },
        message: 'Fill valid date please.'
    },
    validDateTime: {
        validator: function (value) {
            var date = $.fn.datetimebox.defaults.parser(value);
            var s = $.fn.datetimebox.defaults.formatter(date);
            return s === value;
        },
        message: 'Fill valid datetime please.'
    },
    justText: {
        validator: function (value, param) {
            return !value.match(/[0-9]/);
        },
        message: 'Just text.'
    },
    justNumber: {
        validator: function (value, param) {
            return value.match(/^\d+$/);
        },
        message: 'Just number.'
    },
    inList: {
        /**
         * 
         * @param {text} value 
         * @param {Array} param index 0 is element; index 1 is valueField  
         * @returns bool
         */
        validator: function (value, param) {
            let exist = false;
            let selectedValue = param[0].combobox('getValue');
            param[0].combobox('getData').forEach((v) => {
                if (selectedValue == v[param[1] || 'id']) {
                    exist = true;
                    return;
                }
            });
            return exist;
        },
        message: 'The selected choice not in list.'
    },
    equalTo: {
        validator: function (value, param) {
            if (param[1] === undefined) {
                if (param[0][0] === '#') {
                    return value == $(param[0]).val();
                }
                return value == param[0];
            }
            return param[0] == param[1];
        },
        message: 'Value do not match.'
    },
    diffTo: {
        validator: function (value, param) {
            if (param[1] === undefined) {
                if (param[0][0] === '#') {
                    return value !== $(param[0]).val();
                }
                return value != param[0];
            }
            return param[0] != param[1];
        },
        message: 'Value do not different.'
    },
});