window.yii.easyui.app = (function () {
    return {
        editor: {
            readOnly: {
                type: 'textbox',
                options: {
                    readonly: true,
                    multiline: false
                }
            },
            textbox: (options) => {
                return {
                    type: 'textbox',
                    options: $.extend({
                        multiline: false,
                    }, options)
                };
            },
            textarea: (options) => {
                return {
                    type: 'textbox',
                    options: $.extend({
                        multiline: true,
                        height: 40,
                    }, options)
                };
            },
            ref: (refName, options, ajaxCallback = () => { }) => {
                if (yii.app.ref[refName]) {
                    return {
                        type: 'combobox',
                        options: itemRefDropdown(refName, options)
                    };
                } else {
                    ajaxMap[refName](() => {
                        ajaxCallback();
                    });
                }
            },
            wilayah: (options = {}) => {
                return {
                    type: 'combotree',
                    options: {
                        panelMinWidth: 250,
                        loader: wilayahLoader
                    },
                };
            },
            anggaran: (options = {}) => {
                return {
                    type: 'combobox',
                    options: $.extend(
                        anggaranDropdownOptions(),
                        {
                            panelMinWidth: 250,
                        },
                        options
                    ),
                };
            },
        },
    }
})();