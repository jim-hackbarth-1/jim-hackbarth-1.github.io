
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Reincarnate {

    static get name() { return "reincarnate"; }
    static get title() { return "Reincarnate"; }
    static get level() { return 5; }
    static get school() { return "transmutation"; }
    static get isRitual() { return false; }
    static get classes() { return ["druid"]; }
    static get castingTime() { return "1 hour"; }
    static get range() { return "Touch"; }
    static get components() { return "V, S, M (rare oils and unguents worth at least 1,000 gp, which the spell consumes)"; }
    static get duration() { return "Instantaneous"; }
    static get html() { return DnD5ESource.getSpellHtml(Reincarnate, Reincarnate.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const content = `
            <p>
                You touch a dead humanoid or a piece of a dead humanoid. Provided that the creature has been dead no longer than 10 days, the spell forms a new adult body for it and then calls the soul to enter that body.
            </p>
            <p>
                (Additional details under Supplemental Materials.)
            </p>
        `;
        tempFeatures.push(character.getSpellCard(Reincarnate, content));

        const supplement = character.getSpellCard(Reincarnate.name, Reincarnate.#content);
        supplement.name = `spell-supplement-${Reincarnate.name}`;
        supplement.title = Reincarnate.title;
        supplement.isSupplement = true;
        tempFeatures.push(supplement);

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Reincarnate.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You touch a dead humanoid or a piece of a dead humanoid. Provided that the creature has been dead no longer than 10 days, the spell forms a new adult body for it and then calls the soul to enter that body. If the target’s soul isn’t free or willing to do so, the spell fails.
        </p>
        <p>
            The magic fashions a new body for the creature to inhabit, which likely causes the creature’s race to change. The DM rolls a d100 and consults the following table to determine what form the creature takes when restored to life, or the DM chooses a form.
        </p>
        <p>
            <div style="display:flex;gap:10px;">
                <div style="flex:1;">
                    <table style="width:100%;">
                        <caption>Reincarnation Table</caption>
                        <tr>
                            <th>d100</th>
                            <th>Race</th>
                        </tr>
                        <tr>
                            <td class="no-wrap">01-04</td>
                            <td>Dragonborn</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">05-13</td>
                            <td>Dwarf, hill</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">14-21</td>
                            <td>Dwarf, mountain</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">22-25</td>
                            <td>Elf, dark</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">26-34</td>
                            <td>Elf, high</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">35-42</td>
                            <td>Elf, wood</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">43-46</td>
                            <td>Gnome, forest</td>
                        </tr>
                    </table>
                </div>
                <div style="flex:1;">
                    <table style="width:100%;">
                        <caption>Reincarnation Table (continued)</caption>
                        <tr>
                            <th>d100</th>
                            <th>Race</th>
                        </tr>
                        <tr>
                            <td class="no-wrap">47-52</td>
                            <td>Gnome, rock</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">53-56</td>
                            <td>Half-elf</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">57-60</td>
                            <td>Half-orc</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">61-68</td>
                            <td>Halfling, lightfoot</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">69-76</td>
                            <td>Halfling, stout</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">77-96</td>
                            <td>Human</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">97-00</td>
                            <td>Tiefling</td>
                        </tr>
                    </table>
                </div>
            </div>
        </p>
        <p>
            The reincarnated creature recalls its former life and experiences. It retains the capabilities it had in its original form, except it exchanges its original race for the new one and changes its racial traits accordingly.
        </p>
    `;

}
