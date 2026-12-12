
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Creation {

    static get name() { return "creation"; }
    static get title() { return "Creation"; }
    static get level() { return 5; }
    static get school() { return "illusion"; }
    static get isRitual() { return false; }
    static get classes() { return ["sorcerer", "wizard"]; }
    static get castingTime() { return "1 minute"; }
    static get range() { return "30 feet"; }
    static get components() { return "V, S, M (a tiny piece of matter of the same type of the item you plan to create)"; }
    static get duration() { return "Special"; }
    static get html() { return DnD5ESource.getSpellHtml(Creation, Creation.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(Creation, Creation.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Creation.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You pull wisps of shadow material from the Shadowfell to create a nonliving object of vegetable matter within range: soft goods, rope, wood, or something similar. You can also use this spell to create mineral objects such as stone, crystal, or metal. The object created must be no larger than a 5-foot cube, and the object must be of a form and material that you have seen before.
        </p>
        <p>
            The duration depends on the object’s material. If the object is composed of multiple materials, use the shortest duration.
        </p>
        <p>
            <table>
                <tr>
                    <th>Material</th>
                    <th>Duration</th>
                </tr>
                <tr>
                    <td>Vegetable matter</td>
                    <td>1 day</td>
                </tr>
                <tr>
                    <td>Stone, crystal</td>
                    <td>12 hours</td>
                </tr>
                <tr>
                    <td>Precious metals</td>
                    <td>1 hour</td>
                </tr>
                <tr>
                    <td>Gems</td>
                    <td>10 minutes</td>
                </tr>
                <tr>
                    <td>Adamantine, Mithral</td>
                    <td>1 minute</td>
                </tr>
            </table>
        </p>
        <p>
            Using any material created by this spell as another spell’s material component causes that spell to fail.
        </p>
        <p>
            At Higher Levels. When you cast this spell using a spell slot of 6th level or higher, the cube increases by 5 feet for each slot level above 5th.
        </p>
    `;

}
