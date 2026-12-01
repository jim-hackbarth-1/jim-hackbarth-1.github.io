
export class Fighter {

    static get name() {
        return "fighter";
    }

    static get title() {
        return "Fighter";
    }

    static get htmlPath() {
        return "dnd-5e-core/classes/fighter.html";
    }

    static get hitDieSize() {
        return 10;
    }

    static get startingEquipment() {
        return `
            <ul>
                <li>(a) chain mail or (b) leather armor, longbow, and 20 arrows</li>
                <li>(a) a martial weapon and a shield or (b) two martial weapons</li>
                <li>(a) a light crossbow and 20 bolts or (b) two handaxes</li>
                <li>(a) a dungeoneer’s pack or (b) an explorer’s pack</li>
            </ul>
        `;
    }

    static get startingGold() {
        return "5d4 x 10 gp";
    }

    static getMulticlassEligibility(character) {
        const strength = Number(character.getAbilityScore("strength"));
        const dexterity = Number(character.getAbilityScore("dexterity"));
        if (strength >= 13 || dexterity >= 13) {
            return {
                isEligible: true,
                ineligibilityReason: null
            };
        }
        return {
            isEligible: false,
            ineligibilityReason: "Strength or Dexterity >= 13 required"
        };
    }

    static get subClassTitle() {
        return "Martial Archetype";
    }

    static get subClassLevel() {
        return 3;
    }

    static get abilityScoreImprovementLevels() {
        return [4, 6, 8, 12, 14, 16, 19];
    }

    static getSelections(character, classIndex) {
        const selections = [];
        const level = Number(character.classes.find(c => c.value == Fighter.name).level);
        if (level < 1) {
            return selections;
        }
        selections.push(character.getSelection(
            character.selections, `${Fighter.name}-fighting-style`, "Fighting style", 1))
        if (Number(classIndex) == 0) {
            selections.push(character.getSelection(
                character.selections, `${Fighter.name}-skill-proficiencies`, "Skill Proficiencies", 2));
        }
        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        let options = [];
        if (selectionName == `${Fighter.name}-skill-proficiencies`) {
            const proficiencies = [...Fighter.#skillProficiencies];
            for (const proficiency of proficiencies) {
                proficiency.data = proficiency.ability;
            }
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            const selectedElsewhere = character.modifiers
                .filter(m => m.target == "skill-proficiency" && !selectedValues.some(sv => sv.value == m.value))
                .map(m => m.value);
            options = character.getSelectionOptions(
                proficiencies, selectedValues, selectedElsewhere, "Skill proficiencies (choose 2) ...");
            for (const option of options) {
                option.noteText = option.data;
            }
        }
        if (selectionName == `${Fighter.name}-fighting-style`) {
            const fightingStyles = [...Fighter.#fightingStyles];
            for (const fightingStyle of fightingStyles) {
                fightingStyle.html = Fighter.#getFightingStyleHtml(fightingStyle.title, fightingStyle.content);
            }
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(
                fightingStyles, selectedValues, [], "Fighting style (choose 1) ...", true);
        }
        return options;
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const modifiers = [];

        const level = Number(character.classes.find(c => c.value == Fighter.name).level);
        if (level < 1) {
            character.removeSelection(`${Fighter.name}-skill-proficiencies`);
            character.removeSelection(`${Fighter.name}-fighting-style`);
        }

        modifiers.push({
            name: `${Fighter.name}-armor-proficiency-light-armor`,
            title: "Armor proficiency",
            value: "light-armor",
            target: "armor-proficiency"
        });
        modifiers.push({
            name: `${Fighter.name}-armor-proficiency-medium-armor`,
            title: "Armor proficiency",
            value: "medium-armor",
            target: "armor-proficiency"
        });
        modifiers.push({
            name: `${Fighter.name}-armor-proficiency-shield`,
            title: "Armor proficiency",
            value: "shield",
            target: "armor-proficiency"
        });
        modifiers.push({
            name: `${Fighter.name}-weapon-type-proficiency-simple-melee`,
            title: "Weapon proficiency",
            value: "simple-melee",
            target: "weapon-proficiency"
        });
        modifiers.push({
            name: `${Fighter.name}-weapon-type-proficiency-simple-ranged`,
            title: "Weapon proficiency",
            value: "simple-ranged",
            target: "weapon-proficiency"
        });
        modifiers.push({
            name: `${Fighter.name}-weapon-type-proficiency-martial-melee`,
            title: "Weapon proficiency",
            value: "martial-melee",
            target: "weapon-proficiency"
        });
        modifiers.push({
            name: `${Fighter.name}-weapon-type-proficiency-martial-ranged`,
            title: "Weapon proficiency",
            value: "martial-ranged",
            target: "weapon-proficiency"
        });

        if (character.classes[0].value == Fighter.name) {
            modifiers.push({
                name: `${Fighter.name}-armor-proficiency-heavy-armor`,
                title: "Armor proficiency",
                value: "heavy-armor",
                target: "armor-proficiency"
            });

            const proficiencyBonus = character.getProficiencyBonus();
            modifiers.push({
                name: `${Fighter.name}-saving-throw-proficiency-strength`,
                title: "Saving throw proficiency",
                value: "strength",
                target: "saving-throw-proficiency"
            });
            modifiers.push({
                name: `${Fighter.name}-saving-throw-proficiency-constitution`,
                title: "Saving throw proficiency",
                value: "constitution",
                target: "saving-throw-proficiency"
            });

            const skillProficiencies = character.selections.find(s => s.name == `${Fighter.name}-skill-proficiencies`)?.values ?? [];
            for (const skillProficiency of skillProficiencies) {
                if (skillProficiency.value) {
                    modifiers.push({
                        name: `${Fighter.name}-skill-proficiency-${skillProficiency.value}`,
                        title: "Skill proficiency",
                        value: skillProficiency.value,
                        target: "skill-proficiency"
                    });
                }
            }
        }

        let fightingStyle = null;
        const fightingStyles = character.selections.find(o => o.name == `${Fighter.name}-fighting-style`)?.values ?? [];
        if (fightingStyles.length > 0) {
            fightingStyle = fightingStyles[0];
        }
        if (fightingStyle?.value == "archery") {
            modifiers.push({
                name: `${Fighter.name}-fighting-style-${fightingStyle.value}-attack-bonus`,
                target: "to-hit",
                value: 2,
                title: `Fighting style - ${fightingStyle.text}`,
                conditions: [
                    {
                        name: "weapon-type",
                        values: ["simple-ranged", "martial-ranged"]
                    }
                ]
            });
        }
        if (fightingStyle?.value == "defense") {
            const armorTypes = ["light-armor", "medium-armor", "heavy-armor"];
            const hasArmor = character.equipment.some(e =>
                e.isEquipped
                && e.properties
                && e.properties.some(p => p.name == "armor-type" && armorTypes.includes(p.value)));
            if (hasArmor) {
                modifiers.push({
                    name: `${Fighter.name}-fighting-style-${fightingStyle.value}-armor-class-bonus`,
                    target: "armor-class",
                    value: 1,
                    title: `Fighting style - ${fightingStyle.text}`
                });
            }
        }
        if (fightingStyle?.value == "two-weapon-fighting") {
            modifiers.push({
                name: `${Fighter.name}-fighting-style-${fightingStyle.value}-off-hand-damage-bonus`,
                target: "off-hand-ability-modifier-damage",
                value: true,
                title: `Fighting style - ${fightingStyle.text}`
            });
        }

        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}`;
                modifier.sourcePropertyValue = Fighter.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];

        // Fighting Style
        let fightingStyle = null;
        const fightingStyles = character.selections.find(o => o.name == `${Fighter.name}-fighting-style`)?.values ?? [];
        if (fightingStyles.length > 0) {
            fightingStyle = fightingStyles[0];
        }
        if (fightingStyle) {
            const fightingStyleTitle = `Fighting style - ${fightingStyle.text}`
            const fightingStyleHtml = `<p>${Fighter.#fightingStyles.find(fs => fs.name == fightingStyle.value).content}</p>`;
            tempFeatures.push(
                character.getFeatureCard(`${Fighter.name}-fighting-style`, fightingStyleTitle, fightingStyleHtml));
        }

        // Second Wind
        const level = Number(character.classes.find(c => c.value == Fighter.name).level);
        const secondWindHtml = `
            <p>
                You have a limited well of stamina that you can draw on to protect yourself from harm. On your turn, you can use a bonus action to regain hit points equal to 1d10 + ${level}. Once you use this feature, you must finish a short or long rest before you can use it again.
            </p>
        `;
        const secondWind = character.getFeatureCard(`${Fighter.name}-second-wind`, "Second wind", secondWindHtml);
        secondWind.useInfo = { reset: "short-rest", uses: 1 };
        tempFeatures.push(secondWind);

        // Action Surge
        if (level >= 2) {
            let actionSurgeUses = 1;
            let useNote = "Once you use this feature, you must finish a short or long rest before you can use it again.";
            if (level >= 17) {
                actionSurgeUses = 2;
                useNote = "You can use this feature twice before a short or long rest, but only once on the same turn."
            }
            const actionSurgeHtml = `
                <p>
                    You can push yourself beyond your normal limits for a moment. On your turn, you can take one additional action.
                </p>
                <p>
                    ${useNote} 
                </p>
            `;
            const actionSurge = character.getFeatureCard(`${Fighter.name}-action-surge`, "Action surge", actionSurgeHtml);
            actionSurge.useInfo = { reset: "short-rest", uses: actionSurgeUses };
            tempFeatures.push(actionSurge);
        }

        // Extra Attack
        if (level >= 5) {
            let attackNum = "two times";
            if (level >= 11) {
                attackNum = "three times"
            }
            if (level >= 20) {
                attackNum = "four times"
            }
            const extraAttackHtml = `
                <p>
                    You can attack ${attackNum}, instead of once, whenever you take the Attack action on your turn.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Fighter.name}-extra-attack`, "Extra attack", extraAttackHtml));
        }

        // Indomitable
        if (level >= 9) {
            let indomitableUses = 1;
            if (level >= 13) {
                indomitableUses = 2
            }
            if (level >= 17) {
                indomitableUses = 3
            }
            const indomitableHtml = `
                <p>
                    You can reroll a saving throw that you fail. If you do so, you must use the new roll.
                </p>
                <p>
                    You can use this feature ${indomitableUses} times between long rests.
                </p>
            `;
            const indomitable = character.getFeatureCard(`${Fighter.name}-indomitable`, "Indomitable", indomitableHtml);
            indomitable.useInfo = { reset: "long-rest", uses: indomitableUses };
            tempFeatures.push(indomitable);
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}`;
            feature.sourcePropertyValue = Fighter.name;
            feature.cardSource = Fighter.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells) {
        return null;
    }

    static #fightingStyles = [
        { name: "archery", title: "Archery", content: "You gain a +2 bonus to attack rolls you make with ranged weapons." },
        { name: "defense", title: "Defense", content: "While you are wearing armor, you gain a +1 bonus to AC." },
        { name: "dueling", title: "Dueling", content: "When you are wielding a melee weapon in one hand and no other weapons, you gain a +2 bonus to damage rolls with that weapon." },
        { name: "great-weapon-fighting", title: "Great Weapon Fighting", content: "When you roll a 1 or 2 on a damage die for an attack you make with a melee weapon that you are wielding with two hands, you can reroll the die and must use the new roll, even if the new roll is a 1 or a 2. The weapon must have the two-handed or versatile property for you to gain this benefit." },
        { name: "protection", title: "Protection", content: "When a creature you can see attacks a target other than you that is within 5 feet of you, you can use your reaction to impose disadvantage on the attack roll. You must be wielding a shield." },
        { name: "two-weapon-fighting", title: "Two-Weapon Fighting", content: "When you engage in two-weapon fighting, you can add your ability modifier to the damage of the second attack." }
    ];

    static #skillProficiencies = [
        { name: "acrobatics", title: "Acrobatics", ability: "dexterity" },
        { name: "animal-handling", title: "Animal Handling", ability: "wisdom" },
        { name: "athletics", title: "Athletics", ability: "strength" },
        { name: "history", title: "History", ability: "intelligence" },
        { name: "insight", title: "Insight", ability: "wisdom" },
        { name: "intimidation", title: "Intimidation", ability: "charisma" },
        { name: "perception", title: "Perception", ability: "wisdom" },
        { name: "survival", title: "Survival", ability: "wisdom" }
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
