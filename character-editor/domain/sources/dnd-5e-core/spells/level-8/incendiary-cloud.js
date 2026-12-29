
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class IncendiaryCloud {

    static get name() { return "incendiary-cloud"; }
    static get title() { return "Incendiary Cloud"; }
    static get level() { return 8; }
    static get school() { return "conjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["sorcerer", "wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "150 feet"; }
    static get components() { return "V, S, M (a tiny ball of bat guano and sulfur)"; }
    static get duration() { return "Concentration, up to 1 minute"; }
    static get html() { return DnD5ESource.getSpellHtml(IncendiaryCloud, IncendiaryCloud.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo(
            { target: "dc", saveAbility: "dexterity", damageDice: "10d8", damageType: "fire", notes: ["Half damage on save"] });
        tempFeatures.push(character.getSpellCard(IncendiaryCloud, IncendiaryCloud.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = IncendiaryCloud.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            A swirling cloud of smoke shot through with white-hot embers appears in a 20-foot-radius sphere centered on a point within range. The cloud spreads around corners and is heavily obscured. It lasts for the duration or until a wind of moderate or greater speed (at least 10 miles per hour) disperses it.
        </p>
        <p>
            When the cloud appears, each creature in it must make a Dexterity saving throw. A creature takes 10d8 fire damage on a failed save, or half as much damage on a successful one. A creature must also make this saving throw when it enters the spell’s area for the first time on a turn or ends its turn there.
        </p>
        <p>
            The cloud moves 10 feet directly away from you in a direction that you choose at the start of each of your turns.
        </p>
    `;

}
