
export class Monk {

    static get name() {
        return "monk";
    }

    static get title() {
        return "Monk";
    }

    static get htmlPath() {
        return "dnd-5e-core/classes/monk.html";
    }

    static get hitDieSize() {
        return 8;
    }

    static get startingEquipment() {
        return `
            <ul>
                <li>(a) a shortsword or (b) any simple weapon</li>
                <li>(a) a dungeoneer’s pack or (b) an explorer’s pack</li>
                <li>10 darts</li>
            </ul>
        `;
    }

    static get startingGold() {
        return "5d4";
    }

    static getMulticlassEligibility(character) {
        const dexterity = Number(character.getAbilityScore("dexterity"));
        const wisdom = Number(character.getAbilityScore("wisdom"));
        if (dexterity >= 13 && wisdom >= 13) {
            return {
                isEligible: true,
                ineligibilityReason: null
            };
        }
        return {
            isEligible: false,
            ineligibilityReason: "Dexterity and Wisdom >= 13 required"
        };
    }

    static get subClassTitle() {
        return "Monastic Tradition";
    }

    static get subClassLevel() {
        return 3;
    }

    static get abilityScoreImprovementLevels() {
        return [4, 8, 12, 16, 19];
    }

    static getSelections(character, classIndex) {
        const selections = [];
        if (character.classes[0].value == Monk.name) {
            selections.push(character.getSelection(
                character.selections,
                `${Monk.name}-tool-or-musical-instrument`,
                "Tool or musical instrument proficiency",
                1,
                [{ name: "tools" }]));
            selections.push(character.getSelection(
                character.selections,
                `${Monk.name}-skill`,
                "Skill proficiencies",
                2,
                [{ name: "skills" }]));
        }
        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        if (selectionName == `${Monk.name}-tool-or-musical-instrument`) {
            let toolsAndInstruments = [...sources.find(s => s.name == "tools").options];
            toolsAndInstruments = toolsAndInstruments
                .filter(i => i.properties && i.properties.some(p => p.name == "artisans-tools" || p.name == "musical-instrument"));
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            const selectedElsewhere = character.modifiers
                .filter(m => m.target == "tool-proficiency" && !selectedValues.some(sv => sv.value == m.value))
                .map(m => m.value);
            return character.getSelectionOptions(
                toolsAndInstruments, selectedValues, selectedElsewhere, "Tool or musical instrument proficiency (choose 1) ...");
        }
        if (selectionName == `${Monk.name}-skill`) {
            let skills = [...sources.find(s => s.name == "skills").options];
            const monkSkills = ["acrobatics", "athletics", "history", "insight", "religion", "stealth"];
            skills = skills.filter(s => monkSkills.includes(s.name));
            for (const skill of skills) {
                skill.data = skill.ability;
            }
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            const selectedElsewhere = character.modifiers
                .filter(m => m.target == "skill-proficiency" && !selectedValues.some(sv => sv.value == m.value))
                .map(m => m.value);
            const options = character.getSelectionOptions(skills, selectedValues, selectedElsewhere, "Skill proficiencies (choose 2) ...");
            for (const option of options) {
                option.noteText = option.data;
            }
            return options;
        } 
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {
        
        const modifiers = [];

        const level = Number(character.classes.find(c => c.value == Monk.name).level);
        if (level < 1) {
            character.removeSelection(`${Monk.name}-tool-or-musical-instrument`);
            character.removeSelection(`${Monk.name}-skill`);
        }

        modifiers.push({
            name: `${Monk.name}-weapon-type-proficiency-simple-melee`,
            title: "Weapon proficiency",
            value: "simple-melee",
            target: "weapon-proficiency"
        });
        modifiers.push({
            name: `${Monk.name}-weapon-type-proficiency-simple-ranged`,
            title: "Weapon proficiency",
            value: "simple-ranged",
            target: "weapon-proficiency"
        });
        modifiers.push({
            name: `${Monk.name}-weapon-proficiency-short-sword`,
            title: "Weapon proficiency",
            value: "shortsword",
            target: "weapon-proficiency"
        });

        if (character.classes[0].value == Monk.name) {
            modifiers.push({
                name: `${Monk.name}-saving-throw-proficiency-strength`,
                title: "Saving throw proficiency",
                value: "strength",
                target: "saving-throw-proficiency"
            });
            modifiers.push({
                name: `${Monk.name}-saving-throw-proficiency-dexterity`,
                title: "Saving throw proficiency",
                value: "dexterity",
                target: "saving-throw-proficiency"
            });
            const toolProficiencies = character.selections.find(s => s.name == `${Monk.name}-tool-or-musical-instrument`)?.values ?? [];
            for (const toolProficiency of toolProficiencies) {
                if (toolProficiency.value) {
                    modifiers.push({
                        name: `${Monk.name}-tool-proficiency-${toolProficiency.value}`,
                        title: "Tool proficiency",
                        value: toolProficiency.value,
                        target: "tool-proficiency"
                    });
                }
            }
            const skillProficiencies = character.selections.find(s => s.name == `${Monk.name}-skill`)?.values ?? [];
            for (const skillProficiency of skillProficiencies) {
                if (skillProficiency.value) {
                    modifiers.push({
                        name: `${Monk.name}-skill-proficiency-${skillProficiency.value}`,
                        title: "Skill proficiency",
                        value: skillProficiency.value,
                        target: "skill-proficiency"
                    });
                }
            }
        }

        const hasArmor = character.equipment.some(e =>
            e.isEquipped && e.properties && e.properties.some(p => p.name == "armor-type"));
        if (!hasArmor) {
            const acModifier = Number(character.getAbilityScoreModifier("wisdom"));
            modifiers.push({
                name: `${Monk.name}-unarmored-defense-armor-class-modifier`,
                title: "Unarmored defense",
                value: acModifier,
                target: "armor-class"
            });
        }

        let moveBonus = 0;
        if (level >= 2) {
            moveBonus = 10;
        }
        if (level >= 6) {
            moveBonus = 15;
        }
        if (level >= 10) {
            moveBonus = 20;
        }
        if (level >= 14) {
            moveBonus = 25;
        }
        if (level >= 18) {
            moveBonus = 30;
        }
        if (!hasArmor && moveBonus > 0) {
            modifiers.push({
                name: `${Monk.name}-unarmored-movement-speed-modifier`,
                title: "Unarmored Movement",
                value: moveBonus,
                target: "speed"
            });
        }

        const strengthModifier = Number(character.getAbilityScoreModifier("strength"));
        const dexterityModifier = Number(character.getAbilityScoreModifier("dexterity"));
        if (dexterityModifier > strengthModifier && !hasArmor) {
            const martialArtsBonus = dexterityModifier - strengthModifier;
            const nonFinesseMonkWeapons = ["basic-unarmed-strike", "club", "handaxe", "javelin", "light-hammer", "mace", "quarterstaff", "sickle", "spear"];
            modifiers.push({
                name: `${Monk.name}-martial-arts-to-hit-modifier`,
                target: "to-hit",
                value: martialArtsBonus,
                title: "Martial Arts",
                conditions: [{ name: "weapon-name", values: nonFinesseMonkWeapons }]
            });
            modifiers.push({
                name: `${Monk.name}-martial-arts-damage-modifier`,
                target: "damage",
                value: martialArtsBonus,
                title: "Martial Arts",
                conditions: [{ name: "weapon-name", values: nonFinesseMonkWeapons }]
            });
        }

        let martialArtsDamageDieSize = 4;
        let monkWeaponsWithModifiedDamageDieSize = ["basic-unarmed-strike"];
        if (level >= 5) {
            martialArtsDamageDieSize = 6;
            monkWeaponsWithModifiedDamageDieSize = ["basic-unarmed-strike", "club", "dagger", "light-hammer", "sickle"];
        }
        if (level >= 11) {
            martialArtsDamageDieSize = 8;
            monkWeaponsWithModifiedDamageDieSize = ["basic-unarmed-strike", "club", "dagger", "handaxe", "javelin", "light-hammer", "mace", "quarterstaff", "shortsword", "sickle", "spear"];
        }
        if (level >= 17) {
            martialArtsDamageDieSize = 10;
        }
        if (monkWeaponsWithModifiedDamageDieSize.length > 0 && !hasArmor) {
            modifiers.push({
                name: `${Monk.name}-martial-arts-damage-die-size-modifier`,
                target: "damage-die-size",
                value: martialArtsDamageDieSize,
                title: "Martial Arts",
                conditions: [{ name: "weapon-name", values: monkWeaponsWithModifiedDamageDieSize }]
            });
        }

        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}`;
                modifier.sourcePropertyValue = Monk.name;
                character.addModifier(modifier);
            }
        }

    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == Monk.name).level);

        // Martial Arts
        if (level >= 1) {
            const martialArtsHtml = `
                <p>
                    When you use the Attack action with an unarmed strike or a monk weapon on your turn, you can make one unarmed strike as a bonus action. For example, if you take the Attack action and attack with a quarterstaff, you can also make an unarmed strike as a bonus action, assuming you haven’t already taken a bonus action this turn.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Monk.name}-martial-arts`, "Martial Arts", martialArtsHtml));
        }

        // Ki
        if (level >= 2) {
            const kiHtml = `
                <p>
                    Your training allows you to harness the mystic energy of ki. Your access to this energy is represented by a number of ki points. Your monk level determines the number of points you have, as shown in the Ki Points column of the Monk table.
                </p>
                <p>
                    You can spend these points to fuel various ki features. You start knowing three such features: Flurry of Blows, Patient Defense, and Step of the Wind. You learn more ki features as you gain levels in this class.
                </p>
                <p>
                    When you spend a ki point, it is unavailable until you finish a short or long rest, at the end of which you draw all of your expended ki back into yourself. You must spend at least 30 minutes of the rest meditating to regain your ki points.
                </p>
            `;
            const ki = character.getFeatureCard(`${Monk.name}-ki`, "Ki", kiHtml);
            ki.useInfo = { reset: "short-rest", uses: level };
            tempFeatures.push(ki);
        }

        // Flurry of Blows
        if (level >= 2) {
            const flurryOfBlowsHtml = `
                <p>
                    Immediately after you take the Attack action on your turn, you can spend 1 ki point to make two unarmed strikes as a bonus action.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Monk.name}-flurry-of-blows`, "Ki: Flurry of Blows", flurryOfBlowsHtml));
        }

        // Patient Defense
        if (level >= 2) {
            const patientDefenseHtml = `
                <p>
                    You can spend 1 ki point to take the Dodge action as a bonus action on your turn.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Monk.name}-patient-defense`, "Ki: Patient Defense", patientDefenseHtml));
        }

        // Step of the Wind
        if (level >= 2) {
            const stepOfTheWindHtml = `
                <p>
                    You can spend 1 ki point to take the Disengage or Dash action as a bonus action on your turn, and your jump distance is doubled for the turn.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Monk.name}-step-of-the-wind`, "Ki: Step of the Wind", stepOfTheWindHtml));
        }

        // Deflect Missiles
        if (level >= 3) {
            const dexModifier = Number(character.getAbilityScoreModifier("dexterity"));
            const deflectMissilesHtml = `
                <p>
                    You can use your reaction to deflect or catch the missile when you are hit by a ranged weapon attack. When you do so, the damage you take from the attack is reduced by 1d10 + ${dexModifier + level}.
                </p>
                <p>
                    If you reduce the damage to 0, you can catch the missile if it is small enough for you to hold in one hand and you have at least one hand free. If you catch a missile in this way, you can spend 1 ki point to make a ranged attack with the weapon or piece of ammunition you just caught, as part of the same reaction. You make this attack with proficiency, regardless of your weapon proficiencies, and the missile counts as a monk weapon for the attack, which has a normal range of 20 feet and a long range of 60 feet.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Monk.name}-deflect-missiles`, "Deflect Missiles", deflectMissilesHtml));
        }

        // Slow Fall
        if (level >= 4) {
            const slowFallHtml = `
                <p>
                    You can use your reaction when you fall to reduce any falling damage you take by an amount equal to five times your monk level.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Monk.name}-slow-fall`, "Slow Fall", slowFallHtml));
        }

        // Extra Attack
        if (level >= 5) {
            const extraAttackHtml = `
                <p>
                    You can attack twice, instead of once, whenever you take the Attack action on your turn.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Monk.name}-extra-attack`, "Extra Attack", extraAttackHtml));
        }

        // Stunning Strike
        if (level >= 5) {
            const stunningStrikeHtml = `
                <p>
                    You can interfere with the flow of ki in an opponent’s body. When you hit another creature with a melee weapon attack, you can spend 1 ki point to attempt a stunning strike. The target must succeed on a Constitution saving throw or be stunned until the end of your next turn.
                </p>
            `;
            const stunningStrikeAttackInfo = character.getAttackInfo({ target: "dc", attackAbility: "wisdom", saveAbility: "constitution" });
            tempFeatures.push(character.getFeatureCard(
                `${Monk.name}-stunning-strike`, "Stunning Strike", stunningStrikeHtml, Monk.title, stunningStrikeAttackInfo));
        }

        // Ki-Empowered Strikes
        if (level >= 6) {
            const kiEmpoweredStrikesHtml = `
                <p>
                    Your unarmed strikes count as magical for the purpose of overcoming resistance and immunity to nonmagical attacks and damage.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Monk.name}-ki-empowered-strikes`, "Ki-Empowered Strikes", kiEmpoweredStrikesHtml));
        }

        // Evasion
        if (level >= 7) {
            const evasionHtml = `
                <p>
                    Your instinctive agility lets you dodge out of the way of certain area effects, such as a blue dragon’s lightning breath or a fireball spell. When you are subjected to an effect that allows you to make a Dexterity saving throw to take only half damage, you instead take no damage if you succeed on the saving throw, and only half damage if you fail.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Monk.name}-evasion`, "Evasion", evasionHtml));
        }

        // Stillness of Mind
        if (level >= 7) {
            const stillnessOfMindHtml = `
                <p>
                    You can use your action to end one effect on yourself that is causing you to be charmed or frightened.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Monk.name}-stillness-of-mind`, "Stillness of Mind", stillnessOfMindHtml));
        }

        // Unarmored Movement
        if (level >= 9) {
            const unarmoredMovementHtml = `
                <p>
                    You gain the ability to move along vertical surfaces and across liquids on your turn without falling during the move.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Monk.name}-unarmored-movement`, "Unarmored Movement", unarmoredMovementHtml));
        }

        // Purity of Body
        if (level >= 10) {
            const purityOfBodyHtml = `
                <p>
                    Your mastery of the ki flowing through you makes you immune to disease and poison.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Monk.name}-purity-of-body`, "Purity of Body", purityOfBodyHtml));
        }

        // Tongue of the Sun and Moon
        if (level >= 13) {
            const tongueOfTheSunAndMoonHtml = `
                <p>
                    Starting at 13th level, you learn to touch the ki of other minds so that you understand all spoken languages. Moreover, any creature that can understand a language can understand what you say.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${Monk.name}-tongue-of-the-sun-and-moon`, "Tongue of the Sun and Moon", tongueOfTheSunAndMoonHtml));
        }

        // Diamond Soul
        if (level >= 14) {
            const diamondSoulHtml = `
                <p>
                    Your mastery of ki grants you proficiency in all saving throws.
                </p>
                <p>
                    Additionally, whenever you make a saving throw and fail, you can spend 1 ki point to reroll it and take the second result.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Monk.name}-diamond-soul`, "Diamond Soul", diamondSoulHtml));
        }

        // Timeless Body
        if (level >= 15) {
            const timelessBodyHtml = `
                <p>
                    Your ki sustains you so that you suffer none of the frailty of old age, and you can’t be aged magically. You can still die of old age, however. In addition, you no longer need food or water.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Monk.name}-timeless-body`, "Timeless Body", timelessBodyHtml));
        }

        // Empty Body
        if (level >= 18) {
            const emptyBodyHtml = `
                <p>
                    You can use your action to spend 4 ki points to become invisible for 1 minute. During that time, you also have resistance to all damage but force damage.
                </p>
                <p>
                    Additionally, you can spend 8 ki points to cast the astral projection spell, without needing material components. When you do so, you can’t take any other creatures with you.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Monk.name}-empty-body`, "Empty Body", emptyBodyHtml));
        }

        // Perfect Self
        if (level >= 20) {
            const perfectSelfHtml = `
                <p>
                    When you roll for initiative and have no ki points remaining, you regain 4 ki points.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Monk.name}-perfect-self`, "Perfect Self", perfectSelfHtml));
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}`;
            feature.sourcePropertyValue = Monk.name;
            feature.cardSource = Monk.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {
        const level = Number(character.classes.find(c => c.value == Monk.name).level);
        if (level >= 18) {
            spells.push("astral-projection");
        }
    }

    static getSpellCastingInfo(character, allSpells) {
        return null;
    }

}
