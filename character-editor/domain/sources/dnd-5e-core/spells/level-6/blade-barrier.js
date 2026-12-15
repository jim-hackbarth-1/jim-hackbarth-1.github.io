
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class BladeBarrier {

    static get name() { return "blade-barrier"; }
    static get title() { return "Blade Barrier"; }
    static get level() { return 6; }
    static get school() { return "evocation"; }
    static get isRitual() { return false; }
    static get classes() { return ["cleric"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "90 feet"; }
    static get components() { return "V, S"; }
    static get duration() { return "Concentration, up to 10 minutes"; }
    static get html() { return DnD5ESource.getSpellHtml(BladeBarrier, BladeBarrier.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo({
            target: "dc", saveAbility: "dexterity", damageDice: "6d10", damageType: "slashing", notes: ["Half damage on save"]
        });
        tempFeatures.push(character.getSpellCard(BladeBarrier, BladeBarrier.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = BladeBarrier.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You create a vertical wall of whirling, razor-sharp blades made of magical energy. The wall appears within range and lasts for the duration. You can make a straight wall up to 100 feet long, 20 feet high, and 5 feet thick, or a ringed wall up to 60 feet in diameter, 20 feet high, and 5 feet thick. The wall provides three-quarters cover to creatures behind it, and its space is difficult terrain.
        </p>
        <p>
            When a creature enters the wall’s area for the first time on a turn or starts its turn there, the creature must make a Dexterity saving throw. On a failed save, the creature takes 6d10 slashing damage. On a successful save, the creature takes half as much damage.
        </p>
    `;

}
