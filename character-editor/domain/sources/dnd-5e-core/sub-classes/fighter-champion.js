
export class FighterChampion {

    static get name() {
        return "fighter-champion";
    }

    static get title() {
        return "Champion";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/fighter-champion.html";
    }

    static get className() {
        return "fighter";
    }

    static getSelections(character, classIndex) {
        const selections = [];
        const level = Number(character.classes.find(c => c.value == "fighter").level);
        if (level >= 10) {
            selections.push(character.getSelection(
                character.selections, `${FighterChampion.name}-fighting-style`, "Champion fighting style", 1))
        }
        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        let options = [];
        if (selectionName == `${FighterChampion.name}-fighting-style`) {
            const fightingStyles = [...FighterChampion.#fightingStyles];
            for (const fightingStyle of fightingStyles) {
                fightingStyle.html = FighterChampion.#getFightingStyleHtml(fightingStyle.title, fightingStyle.content);
            }
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            const selectedElsewhereValues = character.selections.find(s => s.name == `fighter-fighting-style`)?.values ?? [];
            options = character.getSelectionOptions(
                fightingStyles, selectedValues, selectedElsewhereValues, "Fighting style (choose 1) ...", true);
        }
        return options;
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const level = Number(character.classes.find(c => c.value == "fighter").level);
        if (level < 10) {
            character.removeSelection(`${FighterChampion.name}-fighting-style`);
        } 
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "fighter").level);

        // Improved/Superior Critical
        if (level >= 3) {
            let critName = "improved-critical";
            let critLabel = "19 or 20";
            let critTitle = "Improved Critical"
            if (level >= 15) {
                critName = "superior-critical";
                critLabel = "18-20";
                critTitle = "Superior Critical"
            }
            const critHtml = `
                <p>
                    Your weapon attacks score a critical hit on a roll of ${critLabel}.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${FighterChampion.name}-${critName}`, critTitle, critHtml));
        }

        // Remarkable Athlete
        if (level >= 7) {
            const proficiencyBonus = character.getProficiencyBonus();
            const athleteBonus = Math.ceil(Number(proficiencyBonus) / 2);
            let remarkableAthleteHtml = `
                <p>
                    You can add ${athleteBonus} to any Strength, Dexterity, or Constitution check you make that doesn’t already use your proficiency bonus.
                </p>
            `;
            const strengthMod = character.getAbilityScoreModifier("strength");
            if (strengthMod > 0) {
                remarkableAthleteHtml += `
                    <p>
                        In addition, when you make a running long jump, the distance you can cover increases by ${strengthMod} feet.
                    </p>
                `; 
            }
            tempFeatures.push(character.getFeatureCard(
                `${FighterChampion.name}-remarkable-athlete`, "Remarkable Athlete", remarkableAthleteHtml));
        }

        // Survivor
        if (level >= 18) {
            const conMod = Number(character.getAbilityScoreModifier("constitution")) + 5;
            if (conMod > 0) {
                const survivorHtml = `
                    <p>
                        You attain the pinnacle of resilience in battle. At the start of each of your turns, you regain ${conMod} hit points if you have no more than half of your hit points left. You don’t gain this benefit if you have 0 hit points.
                    </p>
                `;
                tempFeatures.push(character.getFeatureCard(`${FighterChampion.name}-survivor`, "Survivor", survivorHtml));
            }
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = FighterChampion.name;
            feature.cardSource = FighterChampion.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }

    static #fightingStyles = [
        { name: "archery", title: "Archery", content: "You gain a +2 bonus to attack rolls you make with ranged weapons." },
        { name: "defense", title: "Defense", content: "While you are wearing armor, you gain a +1 bonus to AC." },
        { name: "dueling", title: "Dueling", content: "When you are wielding a melee weapon in one hand and no other weapons, you gain a +2 bonus to damage rolls with that weapon." },
        { name: "great-weapon-fighting", title: "Great Weapon Fighting", content: "When you roll a 1 or 2 on a damage die for an attack you make with a melee weapon that you are wielding with two hands, you can reroll the die and must use the new roll, even if the new roll is a 1 or a 2. The weapon must have the two-handed or versatile property for you to gain this benefit." },
        { name: "protection", title: "Protection", content: "When a creature you can see attacks a target other than you that is within 5 feet of you, you can use your reaction to impose disadvantage on the attack roll. You must be wielding a shield." },
        { name: "two-weapon-fighting", title: "Two-Weapon Fighting", content: "When you engage in two-weapon fighting, you can add your ability modifier to the damage of the second attack." }
    ];

    static #getFightingStyleHtml(title, content) {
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
