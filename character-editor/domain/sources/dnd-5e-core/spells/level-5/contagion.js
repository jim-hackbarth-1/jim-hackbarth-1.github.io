
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Contagion {

    static get name() { return "contagion"; }
    static get title() { return "Contagion"; }
    static get level() { return 5; }
    static get school() { return "necromancy"; }
    static get isRitual() { return false; }
    static get classes() { return ["cleric", "druid"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "Touch"; }
    static get components() { return "V, S"; }
    static get duration() { return "7 days"; }
    static get html() { return DnD5ESource.getSpellHtml(Contagion, Contagion.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const content = `
            <p>
                Your touch inflicts disease. Make a melee spell attack against a creature within your reach. On a hit, the target is poisoned.
            </p>
            <p>
                (Additional details under Supplemental Materials.)
            </p>
        `;
        const attackInfo = character.getAttackInfo(
            { target: "to-hit", applyAbilityModifierToDamage: false, notes: ["On a hit the target is poisoned"] });
        const contagion = character.getSpellCard(Contagion, content, characterSpellClasses, attackInfo);
        const saveInfo = character.getAttackInfo({ target: "dc", saveAbility: "constitution" });
        const tempCard = character.getSpellCard(Contagion, content, characterSpellClasses, saveInfo);
        for (const attack of tempCard.attacks) {
            contagion.attacks.push(attack);
        }
        tempFeatures.push(contagion);

        const supplement = character.getSpellCard(Contagion.name, Contagion.#content);
        supplement.name = `spell-supplement-${Contagion.name}`;
        supplement.title = Contagion.title;
        supplement.isSupplement = true;
        tempFeatures.push(supplement);

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Contagion.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            Your touch inflicts disease. Make a melee spell attack against a creature within your reach. On a hit, the target is poisoned.
        </p>
        <p>
            At the end of each of the poisoned target’s turns, the target must make a Constitution saving throw. If the target succeeds on three of these saves, it is no longer poisoned, and the spell ends. If the target fails three of these saves, the target is no longer poisoned, but choose one of the diseases below. The target is subjected to the chosen disease for the spell’s duration.
        </p>
        <p>
            Since this spell induces a natural disease in its target, any effect that removes a disease or otherwise ameliorates a disease’s effects apply to it.
            <ul>
                <li><b>Blinding Sickness.</b> Pain grips the creature’s mind, and its eyes turn milky white. The creature has disadvantage on Wisdom checks and Wisdom saving throws and is blinded.</li>
                <li><b>Filth Fever.</b> A raging fever sweeps through the creature’s body. The creature has disadvantage on Strength checks, Strength saving throws, and attack rolls that use Strength.</li>
                <li><b>Flesh Rot.</b> The creature’s flesh decays. The creature has disadvantage on Charisma checks and vulnerability to all damage.</li>
                <li><b>Mindfire.</b> The creature’s mind becomes feverish. The creature has disadvantage on Intelligence checks and Intelligence saving throws, and the creature behaves as if under the effects of the confusion spell during combat.</li>
                <li><b>Seizure.</b> The creature is overcome with shaking. The creature has disadvantage on Dexterity checks, Dexterity saving throws, and attack rolls that use Dexterity.</li>
                <li><b>Slimy Doom.</b> The creature begins to bleed uncontrollably. The creature has disadvantage on Constitution checks and Constitution saving throws. In addition, whenever the creature takes damage, it is stunned until the end of its next turn.</li>
            </ul>
        </p>
    `;

}
