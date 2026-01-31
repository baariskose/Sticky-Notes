sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("com.smod.ux.stickynotes.stickynote.controller.ListView1", {
        onInit: function () {
            var oData = {
                "Notes": [
                    { "title": "Başlık", "body": "Notlar arasında gezmek için okları kullanınız.", "color": "#ffff88" }
                ]
            };
            this.getView().setModel(new JSONModel(oData), "notesModel");
          
            this.getView().setModel(new JSONModel({
                currentIndex: 1,
                totalCount: 1,
                isPrev: false,
                isNext: false
            }), "navModel");

            this._updateNoteBinding(0);
        },

        _updateNoteBinding: function (iIndex) {
            var oNotesModel = this.getView().getModel("notesModel");
            var oNavModel = this.getView().getModel("navModel");
            var aNotes = oNotesModel.getProperty("/Notes");

            
            var oNote = this.getView().byId("mainStickyNote");
            oNote.bindElement({
                path: "notesModel>/Notes/" + iIndex
            });

           
            oNavModel.setData({
                currentIndex: iIndex + 1,
                totalCount: aNotes.length,
                isPrev: iIndex > 0,
                isNext: iIndex < aNotes.length - 1
            });
        },

        onAddNote: function () {
            var oModel = this.getView().getModel("notesModel");
            var aNotes = oModel.getProperty("/Notes");

            var oNewNote = 
                {
                "title": "",
                "body": "",
                "color": "#d46f6f"
            };
            
            aNotes.unshift(oNewNote); // en üstte al

            oModel.setProperty("/Notes", aNotes);
           
            this._updateNoteBinding(0);
        },

        onNextNote: function () {
            var iCurrent = this.getView().getModel("navModel").getProperty("/currentIndex");
            this._updateNoteBinding(iCurrent); 
        },

        onPrevNote: function () {
            var iCurrent = this.getView().getModel("navModel").getProperty("/currentIndex");
            this._updateNoteBinding(iCurrent - 2);
        }
    });
});