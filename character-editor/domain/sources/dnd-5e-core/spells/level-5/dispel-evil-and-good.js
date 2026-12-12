
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class DispelEvilAndGood {

    static get name() { return "dispel-evil-and-good"; }
    static get title() { return "Dispel Evil and Good"; }
    static get level() { return 5; }
    static get school() { return "abjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["cleric", "paladin"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "Self"; }
    static get components() { return "V, S, M (holy water or powdered silver and iron)"; }
    static get duration() { return "Concentration, up to 1 minute"; }
    static get html() { return DnD5ESource.getSpellHtml(DispelEvilAndGood, DispelEvilAndGood.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo(
            { target: "to-hit", applyAbilityModifierToDamage: false });
        const dispelEvilAndGood = character.getSpellCard(DispelEvilAndGood, DispelEvilAndGood.#content, characterSpellClasses, attackInfo);
        const saveInfo = character.getAttackInfo({ target: "dc", saveAbility: "charisma" });
        const tempCard = character.getSpellCard(DispelEvilAndGood, DispelEvilAndGood.#content, characterSpellClasses, saveInfo);
        for (const attack of tempCard.attacks) {
            dispelEvilAndGood.attacks.push(attack);
        }
        tempFeatures.push(dispelEvilAndGood);
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = DispelEvilAndGood.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            Shimmering energy surrounds and protects you from fey, undead, and creatures originating from beyond the Material Plane. For the duration, celestials, elementals, fey, fiends, and undead have disadvantage on attack rolls against you. You can end the spell early by using either of the following special functions.
        </p>
        <p>
            <b>Break Enchantment.</b> As your action, you touch a creature you can reach that is charmed, frightened, or possessed by a celestial, an elemental, a fey, a fiend, or an undead. The creature you touch is no longer charmed, frightened, or possessed by such creatures.
        </p>
        <p>
            <b>Dismissal.</b> As your action, make a melee spell attack against a celestial, an elemental, a fey, a fiend, or an undead you can reach. On a hit, you attempt to drive the creature back to its home plane. The creature must succeed on a Charisma saving throw or be sent back to its home plane (if it isn’t there already). If they are already on their home plane, undead are sent to the Shadowfell, and fey are sent to the Feywild.
        </p>
    `;

}
