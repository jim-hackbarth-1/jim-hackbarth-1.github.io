
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class MartialAdept {

    static get name() { return "martial-adept"; }
    static get title() { return "Martial Adept"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(MartialAdept, MartialAdept.#content); }

    static checkPrerequisites(character, features) {
        return { prerequisitesMet: true, text: null };
    }

    static getSelections(character, classIndex, level) {
        const selections = [];
        selections.push(character.getSelection(character.selections, `${MartialAdept.name}-maneuvers`, "Maneuvers", 2));
        return selections;
    }

    static getSelectionOptions(character, classIndex, level, selectionName, sources) {
        let options = [];
        if (selectionName == `${MartialAdept.name}-maneuvers`) {
            const maneuvers = [...MartialAdept.#maneuvers];
            for (const maneuver of maneuvers) {
                maneuver.html = MartialAdept.#getManeuverHtml(maneuver.title, maneuver.content);
            }
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(maneuvers, selectedValues, [], "Maneuvers (choose 2) ...", true);
        }
        return options;
    }

    static applyModifiers(character, classIndex, level, targetFilters) {

    }

    static applyFeatures(features, character, classIndex, level) {
        const tempFeatures = [];

        const proficiencyModifier = character.getProficiencyBonus();
        const strengthModifier = Number(character.getAbilityScoreModifier("strength"));
        const dexterityModifier = Number(character.getAbilityScoreModifier("strength"));
        const abilityModifier = (strengthModifier < dexterityModifier) ? dexterityModifier : strengthModifier;
        const dc = 8 + Number(proficiencyModifier) + abilityModifier;
        const content = `
            <p>
                You have martial training that allows you to perform special combat maneuvers. You gain the following benefits:
                <ul>
                    <li>You learn two maneuvers of your choice from the Battle Master archetype. If the maneuver requires a saving throw, the DC is ${dc}.</li>
                    <li>You gain 1 superiority die (if you don't already have superiority dice, it is a d6). This die is used to fuel your maneuvers. It is expended when you use it, and is regained when you finish a short or long rest.</li>
                </ul>
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(MartialAdept.name, MartialAdept.title, content));

        const maneuverSelections = character.selections.filter(s => s.name == `${MartialAdept.name}-maneuvers`);
        for (const maneuverSelection of maneuverSelections) {
            const values = maneuverSelection.values ?? [];
            for (const value of values) {
                if (value.value) {
                    const maneuver = MartialAdept.#maneuvers.find(m => m.name == value.value);
                    tempFeatures.push(character.getFeatureCard(
                        `${MartialAdept.name}-maneuver-${maneuver.name}`, `Combat maneuver - ${maneuver.title}`, `<p>${maneuver.content}</p>`));
                }
            }
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
            feature.sourcePropertyValue = MartialAdept.name;
            feature.cardSource = `${MartialAdept.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex, level) {

    }

    static #content = `
        <p>
            You have martial training that allows you to perform special combat maneuvers. You gain the following benefits:
            <ul>
                <li>You learn two maneuvers of your choice from the Battle Master archetype. If the maneuver requires a saving throw, the DC is equal to 8 + your proficiency bonus + your Strength or Dexterity modifier (your choice).</li>
                <li>You gain 1 superiority die (if you don't already have superiority dice, it is a d6). This die is used to fuel your maneuvers. It is expended when you use it, and is regained when you finish a short or long rest.</li>
            </ul>
        </p>
    `;

    static #maneuvers = [
        { name: "commanders-strike", title: "Commander's Strike", content: "When you take the Attack action on your turn, you can forgo one of your attacks and use a bonus action to direct one of your companions to strike. When you do so, choose a friendly creature who can see or hear you and expend one superiority die. That creature can immediately use its reaction to make one weapon attack, adding the superiority die to the attack's damage roll." },
        { name: "disarming-strike", title: "Disarming Attack", content: "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to disarm the target, forcing it to drop one item of your choice that it's holding. You add the superiority die to the attack's damage roll, and the target must make a Strength saving throw. On a failed save, it drops the object you choose. The object lands at its feet." },
        { name: "distracting-strike", title: "Distracting Strike", content: "When you hit a creature with a weapon attack, you can expend one superiority die to distract the creature, giving your allies an opening. You add the superiority die to the attack's damage roll. The next attack roll against the target by an attacker other than you has advantage if the attack is made before the start of your next turn." },
        { name: "evasive-footwork", title: "Evasive Footwork", content: "When you move, you can expend one superiority die, rolling the die and adding the number rolled to your AC until you stop moving." },
        { name: "feinting-attack", title: "Feinting Attack", content: "You can expend one superiority die and use a bonus action on your turn to feint, choosing one creature within 5 feet of you as your target. You have advantage on your next attack roll against that creature this turn. If that attack hits, add the superiority die to the attack's damage roll." },
        { name: "goading-attack", title: "Goading Attack", content: "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to goad the target into attacking you. You add the superiority die to the attack's damage roll, and the target must make a Wisdom saving throw. On a failed save, the target has disadvantage on all attack rolls against targets other than you until the end of your next turn." },
        { name: "lunging-attack", title: "Lunging Attack", content: "When you make a melee weapon attack on your turn, you can expend one superiority die to increase your reach for that attack by 5 feet. If you hit, you add the superiority die to the attack's damage roll." },
        { name: "maneuvering-attack", title: "Maneuvering Attack", content: "When you hit a creature with a weapon attack, you can expend one superiority die to maneuver one of your comrades into a more advantageous position. You add the superiority die to the attack's damage roll, and you choose a friendly creature who can see or hear you. That creature can use its reaction to move up to half its speed without provoking opportunity attacks from the target of your attack." },
        { name: "menacing-attack", title: "Menacing Attack", content: "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to frighten the target. You add the superiority die to the attack's damage roll, and the target must make a Wisdom saving throw. On a failed save, it is frightened of you until the end of your next turn." },
        { name: "parry", title: "Parry", content: "When another creature damages you with a melee attack, you can use your reaction and expend one superiority die to reduce the damage by the number you roll on your superiority die + your Dexterity modifier." },
        { name: "precision-attack", title: "Precision Attack", content: "When you make a weapon attack roll against a creature, you can expend one superiority die to add it to the roll. You can use this maneuver before or after making the attack roll, but before any effects of the attack are applied." },
        { name: "pushing-attack", title: "Pushing Attack", content: "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to drive the target back. You add the superiority die to the attack's damage roll, and if the target is Large or smaller, it must make a Strength saving throw. On a failed save, you push the target up to 15 feet away from you." },
        { name: "rally", title: "Rally", content: "On your turn, you can use a bonus action and expend one superiority die to bolster the resolve of one of your companions. When you do so, choose a friendly creature who can see or hear you. That creature gains temporary hit points equal to the superiority die roll + your Charisma modifier." },
        { name: "riposte", title: "Riposte", content: "When a creature misses you with a melee attack, you can use your reaction and expend one superiority die to make a melee weapon attack against the creature. If you hit, you add the superiority die to the attack's damage roll." },
        { name: "sweeping-attack", title: "Sweeping Attack", content: "When you hit a creature with a melee weapon attack, you can expend one superiority die to attempt to damage another creature with the same attack. Choose another creature within 5 feet of the original target and within your reach. If the original attack roll would hit the second creature, it takes damage equal to the number you roll on your superiority die. The damage is of the same type dealt by the original attack." },
        { name: "trip-attack", title: "Trip Attack", content: "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to knock the target down. You add the superiority die to the attack's damage roll, and if the target is Large or smaller, it must make a Strength saving throw. On a failed save, you knock the target prone." }
    ];

    static #getManeuverHtml(title, content) {
        return `
            <div class="dnd-5e-content">
                <link rel="stylesheet" type="text/css" href="./domain/sources/dnd-5e-core/dnd-5e-core.css">
                <h3>${title}</h3>
                <hr/>
                <div class="content">
                    <p>${content}</p>
                </div>
            </div>
        `;
    }

}
