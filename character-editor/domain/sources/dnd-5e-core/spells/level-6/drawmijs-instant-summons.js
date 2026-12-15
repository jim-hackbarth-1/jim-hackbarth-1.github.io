
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class DrawmijsInstantSummons {

    static get name() { return "drawmijs-instant-summons"; }
    static get title() { return "Drawmij's Instant Summons"; }
    static get level() { return 6; }
    static get school() { return "conjuration"; }
    static get isRitual() { return true; }
    static get classes() { return ["wizard"]; }
    static get castingTime() { return "1 minute"; }
    static get range() { return "Touch"; }
    static get components() { return "V, S, M (a sapphire worth 1,000 gp)"; }
    static get duration() { return "Until dispelled"; }
    static get html() { return DnD5ESource.getSpellHtml(DrawmijsInstantSummons, DrawmijsInstantSummons.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(DrawmijsInstantSummons, DrawmijsInstantSummons.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = DrawmijsInstantSummons.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You touch an object weighing 10 pounds or less whose longest dimension is 6 feet or less. The spell leaves an invisible mark on its surface and invisibly inscribes the name of the item on the sapphire you use as the material component. Each time you cast this spell, you must use a different sapphire.
        </p>
        <p>
            At any time thereafter, you can use your action to speak the item’s name and crush the sapphire. The item instantly appears in your hand regardless of physical or planar distances, and the spell ends. If another creature is holding or carrying the item, crushing the sapphire doesn’t transport the item to you, but instead you learn who the creature possessing the object is and roughly where that creature is located at that moment.
        </p>
        <p>
            Dispel Magic or a similar effect successfully applied to the sapphire ends this spell’s effect.
        </p>
    `;

}
