window.yii.easyui.user = (function ($) {
    var el;
    var dg;
    var dgOnLoading = false;
    var userForm;
    var userDlg;
    var statusInput;
    var usernameInput;
    var emailInput;
    var newPasswordInput;
    var repeatPasswordInput;

    var userFormDlg = function (row) {

        if (row) {
            title = 'Edit User: ' + row.username;
            url = yii.easyui.ajaxAuthToken({
                r: yii.easyui.user.apiRoute + '/user/update',
                id: row.id
            }, true);
        } else {
            title = 'New User';
            url = yii.easyui.ajaxAuthToken({
                r: yii.easyui.user.apiRoute + '/user/signup-by-admin'
            }, true);
        }

        if (userDlg) {
            userDlg.dialog('setTitle', title);
            userDlg.dialog('open');
            userForm.form({ url: url });
            if (row) {
                userForm.form('load', row);
                statusInput.combobox('setValue', row.status);
                usernameInput.textbox('disable');
                newPasswordInput.passwordbox('disable');
                repeatPasswordInput.passwordbox('disable');
            } else {
                userForm.form('reset');
                usernameInput.textbox('enable');
                newPasswordInput.passwordbox('enable');
                repeatPasswordInput.passwordbox('enable');
            }
        } else {
            userDlg = $('<div></div>').dialog({
                title: title,
                modal: true,
                height: 450,
                width: 355,
                buttons: [
                    {
                        iconCls: 'icon-disk',
                        text: 'Save',
                        handler: function () {
                            userForm.form('submit');
                        }
                    }
                ],
                content: '<div style="padding: 20px"><form id="user-form" method="post"></form></div>'
            });

            userForm = userDlg.find('#user-form');

            usernameInput = $('<input name="username" />');
            userForm.append(usernameInput);
            usernameInput.textbox({
                label: 'Username: ',
                labelPosition: 'top',
                width: 300,
                required: true
            });

            emailInput = $('<input name="email" />');
            userForm.append(emailInput);
            emailInput.textbox({
                label: 'Email: ',
                labelPosition: 'top',
                width: 300,
                required: true,
                validType: 'email'
            });

            newPasswordInput = $('<input id="new-password" name="password"/>');
            userForm.append(newPasswordInput);
            newPasswordInput.passwordbox({
                label: 'Password: ',
                labelPosition: 'top',
                disabled: row ? true : false,
                width: 300,
                required: true
            });

            repeatPasswordInput = $('<input name="repeatPassword"/>');
            userForm.append(repeatPasswordInput);
            repeatPasswordInput.passwordbox({
                label: 'Repeat Password: ',
                labelPosition: 'top',
                disabled: row ? true : false,
                width: 300,
                required: true,
                validType: "equalTo['#new-password']"
            });

            statusInput = $('<input name="status" />');
            userForm.append(statusInput);
            yii.easyui.refDropdown('statusUser', statusInput, function () {
                statusInput.combobox('setValue', row ? row.status : 10);
            });

            yii.easyui.user.extraFieldinForm.forEach((v) => {
                let extraInput = $('<input name="' + v.name + '" />');
                userForm.append(extraInput);
                extraInput[v.control](v.options);
            });

            userForm.form({
                url: url,
                success: function (data) {
                    userDlg.dialog('close');
                    dg.datagrid('reload');
                    yii.easyui.afterSubmit(data);
                }
            });

            if (row) {
                userForm.form('load', row);
            }
        }
    };

    var ajaxResetPassword = function (row) {
        yii.easyui.showMainMask();
        $.ajax({
            url: yii.easyui.ajaxAuthToken({
                r: 'jeasyui/api/user/reset-password',
                id: row.id
            }, true),
            type: 'POST',
            dataType: 'json',
            success: function (res) {
                yii.easyui.hideMainMask();
                $.messager.alert('Reset Password', res.message, 'info');
            },
            error: function (xhr) {
                return yii.easyui.ajaxError(xhr, function () {
                    ajaxGenerateUser(row);
                });
            }
        });
    };

    var ajaxPrintLabel = function (row) {
        yii.easyui.showMainMask();
        $.ajax({
            url: yii.easyui.ajaxAuthToken({
                r: 'jeasyui/api/user/print-label',
                id: row.id
            }, true),
            type: 'POST',
            dataType: 'json',
            success: function (res) {
                yii.easyui.hideMainMask();
                $.messager.alert('Print Label', res.message, 'info');
            },
            error: function (xhr) {
                return yii.easyui.ajaxError(xhr, function () {
                    ajaxPrintLabel(row);
                });
            }
        });
    };

    var ajaxAssign = function (row, role, revoke = false, callback) {
        yii.easyui.showMainMask();
        $.ajax({
            url: yii.easyui.ajaxAuthToken({
                r: 'jeasyui/api/user/assign',
                id: row.id
            }, true),
            data: {
                revoke: revoke,
                role: role,
            },
            type: 'POST',
            dataType: 'json',
            success: function (res) {
                yii.easyui.hideMainMask();
                if (res.success) {
                    dg.datagrid('reload');
                    $.messager.alert('Assigment', res.message, 'info');
                } else {
                    $.messager.alert('Assigment', res.message, 'error');
                }
            },
            error: function (xhr) {
                return yii.easyui.ajaxError(xhr, function () {
                    ajaxAssign(row, role, revoke);
                });
            }
        });
    };

    return {
        isActive: false,
        init: function () {
            el = $('#user-index');
            el.layout({
                fit: true,
                border: false
            }).layout('add', {
                title: 'Detail',
                region: 'east',
                split: true,
                border: true,
                content: '<div id="user-east"></div>',
                width: '40%'
            }).layout('add', {
                region: 'center',
                border: true,
                content: '<table id="user-dg"></table>'
            });

            //            var userEastEl = $('#user-east');
            //            userEastEl.layout({
            //                fit: true,
            //                border: false
            //            }).layout('add', {
            //                title: 'Available Denom',
            //                region: 'south',
            //                split: false,
            //                content: '<table id="user-denom-dg"></table>',
            //                collapsible: true,
            //                border: false,
            //                height: '50%'
            //            }).layout('add', {
            //                region: 'center',
            //                border: false,
            //                content: '<table id="user-subuser-dg"></table>'
            //            });

            dg = el.find('#user-dg');
            dg.datagrid({
                url: yii.easyui.getHost('base'),
                queryParams: yii.easyui.ajaxAuthToken({ r: 'jeasyui/api/jeasyui/user', fields: yii.easyui.user.gridFields.join(',') }),
                method: 'get',
                fit: true,
                border: false,
                striped: true,
                checkOnSelect: false,
                singleSelect: true,
                emptyMsg: 'No Records Found.',
                rownumbers: true,
                pagination: true,
                pageSize: 50,
                remoteFilter: true,
                columns: [yii.easyui.user.gridColumns],
                toolbar: '#user-tb',
                onBeforeLoad: function (params) {
                    if (dgOnLoading === true) {
                        return false;
                    }
                    dgOnLoading = true;
                    return true;
                },
                onLoadSuccess: function (data) {
                    dgOnLoading = false;
                    $(this).datagrid('selectRow', 0);
                },
                onLoadError: function (xhr) {
                    dgOnLoading = false;
                    yii.easyui.ajaxError(xhr, function (r) {
                        if (r) {
                            dg.datagrid('reload');
                        }
                    });
                },
                loadFilter: function (data) {
                    data.total = data._meta.totalCount;
                    return data;
                },
            }).datagrid('enableFilter', [
                yii.easyui.filter.ref(dg, 't0.status', 'statusUser'),
                yii.easyui.filter.customize(dg, 'id', 'equal'),
                yii.easyui.filter.customize(dg, 'username', 'contains', true),
                yii.easyui.filter.customize(dg, 'nama_lengkap', 'contains', true),
                yii.easyui.filter.customize(dg, 'roles', 'contains', true),
            ]);

            $('#user-tb-new').linkbutton({
                text: 'New User',
                iconCls: 'icon-add',
                plain: true,
                onClick: function () {
                    userFormDlg();
                },
            });

            $('#user-tb-edit').linkbutton({
                text: 'Edit',
                iconCls: 'icon-edit',
                plain: true,
                onClick: function () {
                    var row = dg.datagrid('getSelected');
                    if (row) {
                        userFormDlg(row);
                    } else {
                        $.messager.alert('Edit', 'No selected data', 'error');
                    }
                },
            });

            $('#user-tb-hapus').linkbutton({
                text: 'Hapus',
                iconCls: 'icon-remove',
                plain: true,
                onClick: function () {
                    alert('delete');
                }
            });

            $('#user-tb-reset').linkbutton({
                text: 'Reset Password',
                iconCls: 'icon-reload',
                plain: true,
                onClick: function () {
                    var row = dg.datagrid('getSelected');
                    if (row) {
                        $.messager.confirm('Reset Password', 'Are you sure to reset password?', function () {
                            ajaxResetPassword(row);
                        });
                    } else {
                        $.messager.alert('Reset Password', 'No selected data', 'error');
                    }
                }
            });

            var userMmAssignment = $('#user-tb-assignment-mm');
            userMmAssignment.menu({ minWidth: 250 });
            $.each(yii.easyui.user.roles, function (k, v) {
                userMmAssignment.menu('appendItem', {
                    text: 'Assign ' + v.description,
                    onclick: function () {
                        var row = dg.datagrid('getSelected');
                        if (row) {
                            $.messager.confirm('Assigment', 'Are you sure to assign role ' + v.description + '?', function () {
                                ajaxAssign(row, v.name, 0);
                            });
                        } else {
                            $.messager.alert('Assigment', 'No selected data', 'error');
                        }
                    },
                });
            });

            userMmAssignment.menu('appendItem', { separator: true });

            $.each(yii.easyui.user.roles, function (k, v) {
                userMmAssignment.menu('appendItem', {
                    text: 'Revoke ' + v.description,
                    onclick: function () {
                        var row = dg.datagrid('getSelected');
                        if (row) {
                            $.messager.confirm('Revoke', 'Are you sure to revoke ' + v.description + '?', function () {
                                ajaxAssign(row, v.name, 1);
                            });
                        } else {
                            $.messager.alert('Revoke', 'No selected data', 'error');
                        }
                    },
                });
            });

            $('#user-tb-assignment').menubutton({
                text: 'Assigment',
                iconCls: 'icon-lock',
                menu: userMmAssignment
            });

            $('#user-tb-print-label').linkbutton({
                text: 'Print Label',
                iconCls: 'fa-solid fa-barcode',
                plain: true,
                onClick: function () {
                    var row = dg.datagrid('getSelected');
                    if (row) {
                        $.messager.confirm('Print Label', 'Are you sure to print user label?', function () {
                            ajaxPrintLabel(row);
                        });
                    } else {
                        $.messager.alert('Reset Password', 'No selected data', 'error');
                    }
                }
            });

            yii.easyui.user.afterInit.forEach((v) => { v(); });

        },
        afterInit: [],
        apiRoute: 'jeasyui/api/user',
        extraFieldinForm: [],
        gridFields: [
            'id', 'username', 'status', 'roles', 'email', 'nama_lengkap'
        ],
        gridColumns: [
            { field: 'ck', checkbox: true },
            { field: 'id', title: 'ID', width: 30 },
            { field: 'username', title: 'Username', width: 100 },
            { field: 'roles', title: 'Roles', width: 150 },
            {
                field: 't0.status',
                title: 'Status',
                width: 130,
                formatter: yii.easyui.formatter.ref('statusUser', 'status')
            },
            { field: 'nama_lengkap', title: 'Nama', width: 150 },
        ],
    };
})(window.jQuery);