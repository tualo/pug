
Ext.define('Tualo.pug.HTMLViewer', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.pug_htmlviewer',
    requires: [],
    layout: 'fit',
    config: {
        record: null,
        template: '',
    },
    publishes: {
        record: true,
        template: true
    },

    applyTemplate: function (template) {
        this._template = template;
        return template;
    },

    applyRecord: function (record) {
        this._record = record;
        this.loadFrame();
        return record;
    },



    loadFrame: function () {
        const frame = this.items && this.items.get && this.getComponent('frame');
        if (!frame || !frame.rendered) {
            this.on('afterrender', this.loadFrame, this, {
                single: true
            });
            return;
        }

        if (this._record) {
            let id = this._record.get('__id'),
                url = './pugreporthtml/' + this._record.get('__table_name') + '/' + this._template + '';

            if (Ext.isEmpty(this._record.get('__id'))) {
                id = this._record.get('__displayfield');
            }

            this.getComponent('frame').load(url + '/' + id);
        }
    },
    items: [
        {
            itemId: 'frame',
            xtype: 'tualoiframe',
            src: 'about:blank'
        }
    ]
});