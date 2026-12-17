
export class Rogue {

    static get name() {
        return "rogue";
    }

    static get title() {
        return "Rogue";
    }

    static get htmlPath() {
        return "dnd-5e-core/classes/rogue.html";
    }

    static get hitDieSize() {
        return 8;
    }

    static get startingEquipment() {
        return `
            <ul>
                <li>(a) a rapier or (b) a shortsword</li>
                <li>(a) a shortbow and quiver of 20 arrows or (b) a shortsword</li>
                <li>(a) a burglar’s pack, (b) a dungeoneer’s pack, or (c) an explorer’s pack</li>
                <li>Leather armor, two daggers, and thieves’ tools</li>
            </ul>
        `;
    }

    static get startingGold() {
        return "4d4 x 10 gp";
    }

    static getMulticlassEligibility(character) {
        const dexterity = Number(character.getAbilityScore("dexterity"));
        if (dexterity >= 13) {
            return {
                isEligible: true,
                ineligibilityReason: null
            };
        }
        return {
            isEligible: false,
            ineligibilityReason: "Dexterity >= 13 required"
        };
    }

    static get subClassTitle() {
        return "Roguish Archetype";
    }

    static get abilityScoreImprovementLevels() {
        return [4, 8, 10, 12, 16, 19];
    }

    static get subClassLevel() {
        return 3;
    }

    static getSelections(character, classIndex) {
        const selections = [];
        const level = Number(character.classes.find(c => c.value == Rogue.name).level);
        if (level < 1) {
            return selections;
        }
        const skillCount = (Number(classIndex) == 0) ? 4 : 1;
        const skillSelection = character.getSelection(
            character.selections, `${Rogue.name}-skill-proficiencies`, "Skill Proficiencies", skillCount);
        const hasExpertise = Rogue.#hasExpertise(character);
        if (hasExpertise) {
            skillSelection.locked = true;
            skillSelection.alertMessage = "Locked: Skill expertise selected";
        }
        selections.push(skillSelection);
        selections.push(character.getSelection(
            character.selections, `${Rogue.name}-skill-expertise-level-1`, "Skill Expertise - Level 1", 2));
        if (level >= 6) {
            selections.push(character.getSelection(
                character.selections, `${Rogue.name}-skill-expertise-level-6`, "Skill Expertise - Level 6", 2));
        }
        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        let options = [];
        if (selectionName == `${Rogue.name}-skill-proficiencies`) {
            const proficiencies = [...Rogue.#skillProficiencies];
            for (const proficiency of proficiencies) {
                proficiency.data = proficiency.ability;
            }
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            const selectedElsewhere = character.modifiers
                .filter(m => m.target == "skill-proficiency" && !selectedValues.some(sv => sv.value == m.value))
                .map(m => m.value);
            const skillCount = (Number(classIndex) == 0) ? 4 : 1;
            options = character.getSelectionOptions(
                proficiencies, selectedValues, selectedElsewhere, `Skill proficiencies (choose ${skillCount}) ...`);
            for (const option of options) {
                option.noteText = option.data;
            }
        }
        if (selectionName == `${Rogue.name}-skill-expertise-level-1`) {
            let proficiencies = [...character.selections.find(s => s.name == `${Rogue.name}-skill-proficiencies`)?.values ?? []];
            proficiencies.push({ value: "thieves-tools", text: "Thieve's tools" });
            proficiencies = proficiencies.map(p => ({ name: p.value, title: p.text }));
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            const selectedElsewhere = character.selections.find(s => s.name == `${Rogue.name}-skill-expertise-level-6`)?.values ?? [];      
            options = character.getSelectionOptions(
                proficiencies, selectedValues, selectedElsewhere, `Skill Expertise - Level 1 (choose 2) ...`);
        }
        if (selectionName == `${Rogue.name}-skill-expertise-level-6`) {
            let proficiencies = [...character.selections.find(s => s.name == `${Rogue.name}-skill-proficiencies`)?.values ?? []];
            proficiencies.push({ value: "thieves-tools", text: "Thieve's tools" });
            proficiencies = proficiencies.map(p => ({ name: p.value, title: p.text }));
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            const selectedElsewhere = character.selections.find(s => s.name == `${Rogue.name}-skill-expertise-level-1`)?.values ?? [];
            options = character.getSelectionOptions(
                proficiencies, selectedValues, selectedElsewhere, `Skill Expertise - Level 6 (choose 2) ...`);
        }
        
        return options;
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const modifiers = [];

        const level = Number(character.classes.find(c => c.value == Rogue.name).level);
        if (level < 1) {
            character.removeSelection(`${Rogue.name}-skill-proficiencies`);
            character.removeSelection(`${Rogue.name}-skill-expertise-level-1`);
        }
        if (level < 6) {
            character.removeSelection(`${Rogue.name}-skill-expertise-level-6`);
        }

        modifiers.push({
            name: `${Rogue.name}-armor-proficiency-light-armor`,
            title: "Armor proficiency",
            value: "light-armor",
            target: "armor-proficiency"
        });
        modifiers.push({
            name: `${Rogue.name}-tool-proficiency-thieves-tools`,
            title: "Tool proficiency",
            value: "thieves-tools",
            target: "tool-proficiency"
        });
        modifiers.push({
            name: `${Rogue.name}-language-thieves-cant`,
            title: "Language",
            value: { value: "thieves-cant", text: "Thieves' Cant"},
            target: "language"
        });

        if (character.classes[0].value == Rogue.name) {
            modifiers.push({
                name: `${Rogue.name}-weapon-type-proficiency-simple-melee`,
                title: "Weapon proficiency",
                value: "simple-melee",
                target: "weapon-proficiency"
            });
            modifiers.push({
                name: `${Rogue.name}-weapon-type-proficiency-simple-ranged`,
                title: "Weapon proficiency",
                value: "simple-ranged",
                target: "weapon-proficiency"
            });
            modifiers.push({
                name: `${Rogue.name}-weapon-proficiency-crossbow-hand`,
                title: "Weapon proficiency",
                value: "crossbow-hand",
                target: "weapon-proficiency"
            });
            modifiers.push({
                name: `${Rogue.name}-weapon-proficiency-longsword`,
                title: "Weapon proficiency",
                value: "longsword",
                target: "weapon-proficiency"
            });
            modifiers.push({
                name: `${Rogue.name}-weapon-proficiency-rapier`,
                title: "Weapon proficiency",
                value: "rapier",
                target: "weapon-proficiency"
            });
            modifiers.push({
                name: `${Rogue.name}-weapon-proficiency-shortsword`,
                title: "Weapon proficiency",
                value: "shortsword",
                target: "weapon-proficiency"
            });
            modifiers.push({
                name: `${Rogue.name}-saving-throw-proficiency-dexterity`,
                title: "Saving throw proficiency",
                value: "dexterity",
                target: "saving-throw-proficiency"
            });
            modifiers.push({
                name: `${Rogue.name}-saving-throw-proficiency-intelligence`,
                title: "Saving throw proficiency",
                value: "intelligence",
                target: "saving-throw-proficiency"
            });
        }

        if (level >= 15) {
            modifiers.push({
                name: `${Rogue.name}-saving-throw-proficiency-wisdom`,
                title: "Saving throw proficiency",
                value: "wisdom",
                target: "saving-throw-proficiency"
            });
        }
        
        const skillProficiencies = character.selections.find(s => s.name == `${Rogue.name}-skill-proficiencies`)?.values ?? [];
        for (const skillProficiency of skillProficiencies) {
            if (skillProficiency.value) {
                modifiers.push({
                    name: `${Rogue.name}-skill-proficiency-${skillProficiency.value}`,
                    title: "Skill proficiency",
                    value: skillProficiency.value,
                    target: "skill-proficiency"
                });
            }
        }

        const level1SkillExpertise = character.selections.find(s => s.name == `${Rogue.name}-skill-expertise-level-1`)?.values ?? [];
        const proficiencyBonus = Number(character.getProficiencyBonus());
        for (const skill of level1SkillExpertise) {
            if (skill.value && skill.value != "thieves-tools") {
                modifiers.push({
                    name: `${Rogue.name}-skill-expertise-${skill.value}`,
                    title: "Skill expertise",
                    value: proficiencyBonus,
                    target: `skill:${skill.value}`
                });
            }
        }
        const level6SkillExpertise = character.selections.find(s => s.name == `${Rogue.name}-skill-expertise-level-6`)?.values ?? [];
        for (const skill of level6SkillExpertise) {
            if (skill.value && skill.value != "thieves-tools") {
                modifiers.push({
                    name: `${Rogue.name}-skill-expertise-${skill.value}`,
                    title: "Skill expertise",
                    value: proficiencyBonus,
                    target: `skill:${skill.value}`
                });
            }
        }
        
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}`;
                modifier.sourcePropertyValue = Rogue.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == Rogue.name).level);

        // Expertise
        const hasThievesToolsExpertise = Rogue.#hasThievesToolsExpertise(character);
        if (level >= 1 && hasThievesToolsExpertise) {
            const expertiseHtml = `
                <p>
                    Your proficiency bonus is doubled for any ability check you make that uses thieves' tools.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Rogue.name}-expertise`, "Expertise", expertiseHtml));
        }

        // Sneak Attack
        if (level >= 1) {
            const sneakAttackDamageDice = Math.ceil(level / 2);
            const sneakAttackHtml = `
                <p>
                    You know how to strike subtly and exploit a foe’s distraction. Once per turn, you can deal an extra ${sneakAttackDamageDice}d6 damage to one creature you hit with an attack if you have advantage on the attack roll. The attack must use a finesse or a ranged weapon.
                </p>
                <p>
                    You don’t need advantage on the attack roll if another enemy of the target is within 5 feet of it, that enemy isn’t incapacitated, and you don’t have disadvantage on the attack roll.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Rogue.name}-sneak-attack`, "Sneak Attack", sneakAttackHtml));
        }

        // Thieves’ Cant
        if (level >= 1) {
            const thievesCantHtml = `
                <p>
                    During your rogue training you learned thieves’ cant, a secret mix of dialect, jargon, and code that allows you to hide messages in seemingly normal conversation. Only another creature that knows thieves’ cant understands such messages. It takes four times longer to convey such a message than it does to speak the same idea plainly.
                </p>
                <p>
                    In addition, you understand a set of secret signs and symbols used to convey short, simple messages, such as whether an area is dangerous or the territory of a thieves’ guild, whether loot is nearby, or whether the people in an area are easy marks or will provide a safe house for thieves on the run.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Rogue.name}-thieves-cant`, "Thieves’ Cant", thievesCantHtml));
        }

        // Cunning Action
        if (level >= 2) {
            const cunningActionHtml = `
                <p>
                    Your quick thinking and agility allow you to move and act quickly. You can take a bonus action on each of your turns in combat. This action can be used only to take the Dash, Disengage, or Hide action.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Rogue.name}-cunning-action`, "Cunning Action", cunningActionHtml));
        }

        // Uncanny Dodge
        if (level >= 5) {
            const uncannyDodgeHtml = `
                <p>
                    When an attacker that you can see hits you with an attack, you can use your reaction to halve the attack’s damage against you.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Rogue.name}-uncanny-dodge`, "Uncanny Dodge", uncannyDodgeHtml));
        }

        // Evasion
        if (level >= 7) {
            const evasionHtml = `
                <p>
                    You can nimbly dodge out of the way of certain area effects, such as an ancient red dragon’s fiery breath or an ice storm spell. When you are subjected to an effect that allows you to make a Dexterity saving throw to take only half damage, you instead take no damage if you succeed on the saving throw, and only half damage if you fail.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Rogue.name}-evasion`, "Evasion", evasionHtml));
        }

        // Reliable Talent
        if (level >= 11) {
            const reliableTalentHtml = `
                <p>
                    You have refined your chosen skills until they approach perfection. Whenever you make an ability check that lets you add your proficiency bonus, you can treat a d20 roll of 9 or lower as a 10.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Rogue.name}-reliable-talent`, "Reliable Talent", reliableTalentHtml));
        }

        // Blindsense
        if (level >= 14) {
            const blindsenseHtml = `
                <p>
                    If you are able to hear, you are aware of the location of any hidden or invisible creature within 10 feet of you.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Rogue.name}-blindsense`, "Blindsense", blindsenseHtml));
        }

        // Elusive
        if (level >= 18) {
            const elusiveHtml = `
                <p>
                    You are so evasive that attackers rarely gain the upper hand against you. No attack roll has advantage against you while you aren’t incapacitated.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Rogue.name}-elusive`, "Elusive", elusiveHtml));
        }

        // Stroke of Luck
        if (level >= 20) {
            const strokeOfLuckHtml = `
                <p>
                    You have an uncanny knack for succeeding when you need to. If your attack misses a target within range, you can turn the miss into a hit. Alternatively, if you fail an ability check, you can treat the d20 roll as a 20.
                </p>
                <p>
                    Once you use this feature, you can’t use it again until you finish a short or long rest.
                </p>
            `;
            const strokeOfLuck = character.getFeatureCard(`${Rogue.name}-stroke-of-luck`, "Stroke of Luck", strokeOfLuckHtml);
            strokeOfLuck.useInfo = { reset: "short-rest", uses: 1 };
            tempFeatures.push(strokeOfLuck);
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}`;
            feature.sourcePropertyValue = Rogue.name;
            feature.cardSource = Rogue.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells) {
        return null;
    }

    static #skillProficiencies = [
        { name: "acrobatics", title: "Acrobatics", ability: "dexterity" },
        { name: "athletics", title: "Athletics", ability: "strength" },
        { name: "deception", title: "Deception", ability: "charisma" },
        { name: "insight", title: "Insight", ability: "wisdom" },
        { name: "intimidation", title: "Intimidation", ability: "charisma" },
        { name: "investigation", title: "Investigation", ability: "intelligence" },
        { name: "perception", title: "Perception", ability: "wisdom" },
        { name: "performance", title: "Performance", ability: "charisma" },
        { name: "persuasion", title: "Persuasion", ability: "charisma" },
        { name: "sleight-of-hand", title: "Sleight of Hand", ability: "dexterity" },
        { name: "stealth", title: "Stealth", ability: "dexterity" }
    ];

    static #hasExpertise(character) {
        const hasLevel1Expertise = character.selections.some(
            s => s.name == `${Rogue.name}-skill-expertise-level-1` && s.values.some(v => v.value));
        const hasLevel6Expertise = character.selections.some(
            s => s.name == `${Rogue.name}-skill-expertise-level-6` && s.values.some(v => v.value));
        return hasLevel1Expertise || hasLevel6Expertise;
    }

    static #hasThievesToolsExpertise(character) {
        let selections = character.selections.find(s => s.name == `${Rogue.name}-skill-expertise-level-1`)?.values ?? [];
        for (const skill of selections) {
            if (skill.value == "thieves-tools") {
                return true;
            }
        }
        selections = character.selections.find(s => s.name == `${Rogue.name}-skill-expertise-level-6`)?.values ?? [];
        for (const skill of selections) {
            if (skill.value == "thieves-tools") {
                return true;
            }
        }
        return false;
    }

}
