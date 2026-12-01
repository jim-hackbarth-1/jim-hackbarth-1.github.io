
export class Barbarian {

    static get name() {
        return "barbarian";
    }

    static get title() {
        return "Barbarian";
    }

    static get htmlPath() {
        return "dnd-5e-core/classes/barbarian.html";
    }

    static get hitDieSize() {
        return 12;
    }

    static get startingEquipment() {
        return `
            <ul>
                <li>(a) a greataxe or (b) any martial melee weapon</li>
                <li>(a) two handaxes or (b) any simple weapon</li>
                <li>An explorer's pack and four javelins</li>
            </ul>
        `;
    }

    static get startingGold() {
        return "2d4 x 10 gp";
    }

    static getMulticlassEligibility(character) {
        const strength = Number(character.getAbilityScore("strength"));
        if (strength >= 13) {
            return {
                isEligible: true,
                ineligibilityReason: null
            };
        }
        return {
            isEligible: false,
            ineligibilityReason: "Strength >= 13 required"
        };
    }

    static get subClassTitle() {
        return "Primal Path";
    }

    static get subClassLevel() {
        return 3;
    }

    static get abilityScoreImprovementLevels() {
        return [4, 8, 12, 16, 19];
    }

    static getSelections(character, classIndex) {
        const selections = [];
        const level = Number(character.classes.find(c => c.value == "barbarian").level);
        if (level < 1) {
            return selections;
        }
        if (Number(classIndex) == 0) {
            selections.push(character.getSelection(
                character.selections, `${Barbarian.name}-skill-proficiencies`, "Skill Proficiencies", 2));
        }
        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        let options = [];
        if (selectionName == `${Barbarian.name}-skill-proficiencies`) {
            const proficiencies = [...Barbarian.#skillProficiencies];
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
        return options;
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const modifiers = [];

        const level = Number(character.classes.find(c => c.value == Barbarian.name).level);
        if (level < 1) {
            character.removeSelection(`${Barbarian.name}-skill-proficiencies`);
        }

        if (character.classes[0].value == Barbarian.name) {
            modifiers.push({
                name: `${Barbarian.name}-armor-proficiency-light-armor`,
                title: "Armor proficiency",
                value: "light-armor",
                target: "armor-proficiency"
            });
            modifiers.push({
                name: `${Barbarian.name}-armor-proficiency-medium-armor`,
                title: "Armor proficiency",
                value: "medium-armor",
                target: "armor-proficiency"
            });
        }
        modifiers.push({
            name: `${Barbarian.name}-armor-proficiency-shield`,
            title: "Armor proficiency",
            value: "shield",
            target: "armor-proficiency"
        });
        modifiers.push({
            name: `${Barbarian.name}-weapon-type-proficiency-simple-melee`,
            title: "Weapon proficiency",
            value: "simple-melee",
            target: "weapon-proficiency"
        });
        modifiers.push({
            name: `${Barbarian.name}-weapon-type-proficiency-martial-melee`,
            title: "Weapon proficiency",
            value: "martial-melee",
            target: "weapon-proficiency"
        });
        modifiers.push({
            name: `${Barbarian.name}-weapon-type-proficiency-simple-ranged`,
            title: "Weapon proficiency",
            value: "simple-ranged",
            target: "weapon-proficiency"
        });
        modifiers.push({
            name: `${Barbarian.name}-weapon-type-proficiency-martial-ranged`,
            title: "Weapon proficiency",
            value: "martial-ranged",
            target: "weapon-proficiency"
        });
        if (character.classes[0].value == Barbarian.name) {
            const proficiencyBonus = character.getProficiencyBonus();
            modifiers.push({
                name: `${Barbarian.name}-saving-throw-proficiency-strength`,
                title: "Saving throw proficiency",
                value: "strength",
                target: "saving-throw-proficiency"
            });
            modifiers.push({
                name: `${Barbarian.name}-saving-throw-proficiency-constitution`,
                title: "Saving throw proficiency",
                value: "constitution",
                target: "saving-throw-proficiency"
            });
            const skillProficiencies = character.selections.find(s => s.name == `${Barbarian.name}-skill-proficiencies`)?.values ?? [];
            for (const skillProficiency of skillProficiencies) {
                if (skillProficiency.value) {
                    modifiers.push({
                        name: `${Barbarian.name}-skill-proficiency-${skillProficiency.value}`,
                        title: "Skill proficiency",
                        value: skillProficiency.value,
                        target: "skill-proficiency"
                    });
                }
            }
        }

        const armorTypes = ["light-armor", "medium-armor", "heavy-armor"];
        const hasArmor = character.equipment.some(e =>
            e.isEquipped
            && e.properties
            && e.properties.some(p => p.name == "armor-type" && armorTypes.includes(p.value)));
        if (character.classes[0].value == Barbarian.name && !hasArmor) {
            const acModifier = Number(character.getAbilityScoreModifier("constitution"));
            modifiers.push({
                name: `${Barbarian.name}-unarmored-defense-armor-class-modifier`,
                title: "Unarmored defense",
                value: acModifier,
                target: "armor-class"
            });
        }

        const hasHeavyArmor = character.equipment.some(e =>
            e.isEquipped
            && e.properties
            && e.properties.some(p => p.name == "armor-type" && p.value == "heavy-armor"));
        if (level >= 5 && !hasHeavyArmor) {
            modifiers.push({
                name: `${Barbarian.name}-fast-movement-speed-modifier`,
                title: "Fast movement",
                value: 10,
                target: "speed"
            });
        }

        if (level == 20) {
            modifiers.push({
                name: `${Barbarian.name}-primal-champion-ability-score-modifier-strength`,
                title: "Primal champion",
                value: 4,
                target: "ability-score:strength"
            });
            modifiers.push({
                name: `${Barbarian.name}-primal-champion-ability-score-modifier-constitution`,
                title: "Primal champion",
                value: 4,
                target: "ability-score:constitution"
            });
            modifiers.push({
                name: `${Barbarian.name}-primal-champion-modified-max-ability-score-modifier-strength`,
                title: "Primal champion",
                value: 4,
                target: "modified-max-ability-score:strength"
            });
            modifiers.push({
                name: `${Barbarian.name}-primal-champion-modified-max-ability-score-modifier-constitution`,
                title: "Primal champion",
                value: 4,
                target: "modified-max-ability-score:constitution"
            });
        }

        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}`;
                modifier.sourcePropertyValue = Barbarian.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];

        // rage
        const level = Number(character.classes.find(c => c.value == Barbarian.name).level);
        const hasHeavyArmor = character.equipment.some(e =>
            e.isEquipped
            && e.properties
            && e.properties.some(p => p.name == "armor-type" && p.value == "heavy-armor"));
        if (!hasHeavyArmor) {
            const numberOfRages = Barbarian.#getNumberOfRages(level);
            let rageLimitLabel = "";
            let useInfo = {
                reset: "long-rest",
                uses: numberOfRages
            };
            if (numberOfRages != "unlimited") {
                rageLimitLabel = `<p>Once you have raged ${numberOfRages} times, you must finish a long rest before you can rage again.</p>`;
                useInfo = null;
            }
            const rageDamage = Barbarian.#getRageDamage(level);
            const rageHtml = `
                <p>In battle, you fight with primal ferocity. On your turn, you can enter a rage as a bonus action.</p>
                <p>While raging, you gain the following benefits if you aren't wearing heavy armor:</p>
                <ul>
                    <li>You have advantage on Strength checks and Strength saving throws.</li>
                    <li>When you make a melee weapon attack using Strength, you gain a +${rageDamage} bonus to the damage roll.</li>
                    <li>You have resistance to bludgeoning, piercing, and slashing damage.</li>
                </ul>
                <p>If you are able to cast spells, you can't cast them or concentrate on them while raging.</p>
                <p>Your rage lasts for 1 minute. It ends early if you are knocked unconscious or if your turn ends and you haven't attacked a hostile creature since your last turn or taken damage since then. You can also end your rage on your turn as a bonus action.</p>
                ${rageLimitLabel}
            `;
            const rage = character.getFeatureCard(`${Barbarian.name}-rage`, "Rage", rageHtml);
            rage.useInfo = useInfo;
            tempFeatures.push(rage);
        }

        const armorTypes = ["light-armor", "medium-armor", "heavy-armor"];
        const hasArmor = character.equipment.some(e =>
            e.isEquipped
            && e.properties
            && e.properties.some(p => p.name == "armor-type" && armorTypes.includes(p.value)));
        if (character.classes[0].value == Barbarian.name && !hasArmor) {
            const unarmoredDefenseHtml = `
                <p>While you are not wearing any armor, your armor class equals 10 + your Dexterity modifier + your Constitution modifier. You can use a shield and still gain this benefit.</p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Barbarian.name}-unarmored-defense`, "Unarmored Defense", unarmoredDefenseHtml));
        }

        if (level >= 2) {
            const recklessAttackHtml = `
                <p>You can throw aside all concern for defense to attack with fierce desperation. When you make your first attack on your turn, you can decide to attack recklessly. Doing so gives you advantage on melee weapon attack rolls using Strength during this turn, but attack rolls against you have advantage until your next turn.</p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Barbarian.name}-reckless-attack`, "Reckless Attack", recklessAttackHtml));

            const dangerSenseHtml = `
                <p>You gain an uncanny sense of when things nearby aren't as they should be, giving you an edge when you dodge away from danger. You have advantage on Dexterity saving throws against effects that you can see, such as traps and spells. To gain this benefit, you can't be blinded, deafened, or incapacitated.</p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Barbarian.name}-danger-sense`, "Danger Sense", dangerSenseHtml));
        }
        if (character.classes[0].value == Barbarian.name && level >= 5) {
            const extraAttackHtml = `
                <p>You can attack twice, instead of once, whenever you take the Attack action on your turn.</p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Barbarian.name}-extra-attack`, "Extra Attack", extraAttackHtml));
        }
        if (level >= 5 && !hasHeavyArmor) {
            const fastMovementHtml = `
                <p>Your speed increases by 10 feet while you aren't wearing heavy armor.</p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Barbarian.name}-fast-movement`, "Fast Movement", fastMovementHtml));
        }
        if (level >= 7) {
            const feralInstinctHtml = `
                <p>Your instincts are so honed that you have advantage on initiative rolls.</p>
                <p>Additionally, if you are surprised at the beginning of combat and aren't incapacitated, you can act normally on your first turn, but only if you enter your rage before doing anything else on that turn.</p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Barbarian.name}-feral-instinct`, "Feral Instinct", feralInstinctHtml));
        }
        if (level >= 9) {
            let brutalCriticalDamageDice = "one";
            let die = "die";
            if (level >= 13) {
                brutalCriticalDamageDice = "two";
                die = "dice"
            }
            if (level >= 17) {
                brutalCriticalDamageDice = "three";
                die = "dice"
            }
            const brutalCriticalHtml = `
                <p>You can roll ${brutalCriticalDamageDice} additional weapon damage ${die} when determining the extra damage for a critical hit with a melee attack.</p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Barbarian.name}-brutal-critical`, "Brutal Critical", brutalCriticalHtml));
        }
        if (level >= 11) {
            const relentlessRageHtml = `
                <p>Your rage can keep you fighting despite grievous wounds. If you drop to 0 hit points while you're raging and don't die outright, you can make a DC 10 Constitution saving throw. If you succeed, you drop to 1 hit point instead.</p>
                <p>Each time you use this feature after the first, the DC increases by 5. When you finish a short or long rest, the DC resets to 10.</p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Barbarian.name}-relentless-rage`, "Relentless Rage", relentlessRageHtml));
        }
        if (level >= 15) {
            const persistentRageHtml = `
                <p>Your rage is so fierce that it ends early only if you fall unconscious or if you choose to end it.</p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Barbarian.name}-persistent-rage`, "Persistent Rage", persistentRageHtml));
        }
        if (level >= 18) {
            const indomitableMightHtml = `
                <p>If your total for a Strength check is less than your Strength score, you can use that score in place of the total.</p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Barbarian.name}-indomitable-might`, "Indomitable Might", indomitableMightHtml));
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}`;
            feature.sourcePropertyValue = Barbarian.name;
            feature.cardSource = Barbarian.title;
            features.push(feature);
        }
           
    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells) {
        return null;
    }

    static #skillProficiencies = [
        { name: "animal-handling", title: "Animal Handling", ability: "wisdom" },
        { name: "athletics", title: "Athletics", ability: "strength" },
        { name: "intimidation", title: "Intimidation", ability: "charisma" },
        { name: "nature", title: "Nature", ability: "intelligence" },
        { name: "perception", title: "Perception", ability: "wisdom" },
        { name: "survival", title: "Survival", ability: "wisdom" }
    ];

    static #getNumberOfRages(level) {
        let count = 2;
        if (level >= 3) {
            count++;
        }
        if (level >= 6) {
            count++;
        }
        if (level >= 12) {
            count++;
        }
        if (level >= 17) {
            count++;
        }
        if (level >= 20) {
            count = "unlimited"
        }
        return count;
    }

    static #getRageDamage(level) {
        let rageDamage = 2;
        if (level >= 9) {
            rageDamage = 3;
        }
        if (level >= 16) {
            rageDamage = 4;
        }
        return rageDamage;
    }

}
