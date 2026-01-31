sap.ui.define([
    "sap/ui/core/Control",
    "sap/m/Input",
    "sap/m/TextArea",
    "sap/m/Button",
    "sap/m/ColorPalettePopover",
    "sap/ui/dom/includeStylesheet"
], function (Control, Input, TextArea, Button, ColorPalettePopover, includeStylesheet) {
    "use strict";

    return Control.extend("com.smod.ux.stickynotes.stickynote.controls.StickyNote", {
        metadata: {
            properties: {
                title: { type: "string" },
                body: { type: "string"},
                color: { type: "sap.ui.core.CSSColor", defaultValue: "#ffff88" },
                isEditing: { type: "boolean", defaultValue: false }
            },
            events: {
                save: { parameters: { title: { type: "string" }, body: { type: "string" } } }
            }
        },

        init: function () {
            var libraryPath = jQuery.sap.getModulePath("com.smod.ux.stickynotes.stickynote.controls"); //get the server location of the ui library
			jQuery.sap.includeStyleSheet(libraryPath + "/style.css");
            
            this.addEventDelegate({
                onfocusout: function (oEvent) {
                    setTimeout(function () {
                        var oDomRef = this.getDomRef();
                        if (oDomRef && !oDomRef.contains(document.activeElement)) {
                            if (this.getIsEditing()) {
                                this.setIsEditing(false);
                                this.fireSave({ title: this.getTitle(), body: this.getBody() });
                            }
                        }
                    }.bind(this), 200);
                }
            }, this);
        },

        onclick: function (oEvent) {
            if (!this.getIsEditing() && !oEvent.target.closest(".sapMBtn")) {
                this.setIsEditing(true);
            }
        },

        _openColorPicker: function (oEvent) {
            var oButton = oEvent.getSource();
            if (!this._oColorPopover) {
                this._oColorPopover = new ColorPalettePopover({
                    colorSelect: function (oEvent2) {
                        this.setProperty("color", oEvent2.getParameter("value"));
                    }.bind(this)
                });
            }
            this._oColorPopover.openBy(oButton);
        },

        renderer:  function (oRm, oControl) {

                oRm.openStart("div", oControl); // <div
                oRm.class("smodStickyNote"); // class = 
                oRm.style("background-color", oControl.getColor());
                oRm.openEnd(); // >

             
                oRm.openStart("div").class("smodActionArea").openEnd(); // <div>
                oRm.renderControl(new Button({
                    icon: "sap-icon://palette",
                    type: "Transparent",
                    press: oControl._openColorPicker.bind(oControl)
                }));
                oRm.close("div"); // </div>

                if (oControl.getIsEditing()) {
                    oRm.openStart("div").class("smodEditContainer").openEnd(); // <div class= >
                    
                    oRm.renderControl(new Input({
                        value: oControl.getTitle(),
                        placeholder: "Başlık...",
                        width: "100%",
                        liveChange: function(input) { oControl.setProperty("title", input.getParameter("value"), true); }
                    }).addStyleClass("smodTitleInput"));

                    oRm.renderControl(new TextArea({
                        value: oControl.getBody(),
                        placeholder: "Notunuz...",
                        width: "100%",
                        height: "100%", 
                        growing: false, 
                        liveChange: function(input) { oControl.setProperty("body", input.getParameter("value"), true); }
                    }).addStyleClass("smodBodyTextArea"));
                    
                    oRm.close("div");
                } else {
                    oRm.openStart("div").class("smodTitleText").openEnd();
                    oRm.text(oControl.getTitle() || "Başlık...");
                    oRm.close("div");

                    oRm.openStart("div").class("smodBodyText").openEnd();
                    oRm.text(oControl.getBody() || "...");
                    oRm.close("div");
                }

                oRm.close("div");
            }
    });
});