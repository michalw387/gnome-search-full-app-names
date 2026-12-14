// SPDX-License-Identifier: GPL-2.0-or-later
import Pango from 'gi://Pango';
import {Extension, InjectionManager} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as AppDisplay from 'resource:///org/gnome/shell/ui/appDisplay.js';

const WRAPPED = {
    line_wrap: true,
    line_wrap_mode: Pango.WrapMode.WORD_CHAR,
    ellipsize: Pango.EllipsizeMode.NONE,
    line_alignment: Pango.Alignment.CENTER,
};

// GNOME creates search-result app icons with expandTitleOnHover: false,
// so long names stay ellipsized. Make their labels wrap instead.
export default class SearchFullAppNames extends Extension {
    enable() {
        // Labels changed so far, with their original settings, so that
        // disable() can put back the ones still on screen or in the cache.
        this._labels = new Map();
        this._injections = new InjectionManager();
        const labels = this._labels;
        this._injections.overrideMethod(AppDisplay.AppSearchProvider.prototype, 'createResultObject',
            original => function (...args) {
                const result = original.call(this, ...args);
                const clutterText = result instanceof AppDisplay.AppIcon
                    ? result.icon?.label?.clutterText : null;
                if (clutterText) {
                    const saved = Object.fromEntries(
                        Object.keys(WRAPPED).map(key => [key, clutterText[key]]));
                    labels.set(clutterText, saved);
                    clutterText.connectObject('destroy', () => labels.delete(clutterText), labels);
                    clutterText.set(WRAPPED);
                }
                return result;
            });
    }

    disable() {
        this._injections.clear();
        this._injections = null;
        for (const [clutterText, saved] of this._labels) {
            clutterText.disconnectObject(this._labels);
            clutterText.set(saved);
        }
        this._labels = null;
    }
}
