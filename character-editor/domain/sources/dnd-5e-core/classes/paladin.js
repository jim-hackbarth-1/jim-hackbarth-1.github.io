
export class Paladin {

    static get name() {
        return "paladin";
    }

    static get title() {
        return "Paladin";
    }

    static get htmlPath() {
        return "dnd-5e-core/classes/paladin.html";
    }

    static get hitDieSize() {
        return 10;
    }

    static get startingEquipment() {
        return `
            <ul>
                <li>(a) a martial weapon and a shield or (b) two martial weapons</li>
                <li>(a) five javelins or (b) any simple melee weapon</li>
                <li>(a) a priest’s pack or (b) an explorer’s pack</li>
                <li>Chain mail and a holy symbol</li>
            </ul>
        `;
    }

    static get startingGold() {
        return "5d4 x 10 gp";
    }

    static getMulticlassEligibility(character) {
        const strength = Number(character.getAbilityScore("strength"));
        const charisma = Number(character.getAbilityScore("charisma"));
        if (strength >= 13 && charisma >= 13) {
            return {
                isEligible: true,
                ineligibilityReason: null
            };
        }
        return {
            isEligible: false,
            ineligibilityReason: "Strength and Charisma >= 13 required"
        };
    }

    static get subClassTitle() {
        return "Sacred Oath";
    }

    static get subClassLevel() {
        return 3;
    }

    static get abilityScoreImprovementLevels() {
        return [4, 8, 12, 16, 19];
    }

    static getSelections(character, classIndex) {
        let selections = [];
        const level = Number(character.classes.find(c => c.value == Paladin.name).level);
        if (character.classes[0].value == Paladin.name && level >= 1) {
            selections.push(character.getSelection(
                character.selections, `${Paladin.name}-skills`, "Skills", 2, [{ name: "skills" }]));
        }
        if (level >= 2) {
            selections.push(character.getSelection(
                character.selections, `${Paladin.name}-fighting-style`, "Fighting style", 1));
        }
        for (let i = 3; i <= 20; i++) {
            if (level >= i) {
                const spellCount = Paladin.#getSpellCount(i);
                if (spellCount > 0) {
                    selections.push(character.getSpellSelection(i, classIndex, 0, spellCount, false));
                }
            }
        }
        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        if (selectionName == `${Paladin.name}-skills`) {
            return Paladin.#getSkillSelectionOptions(character, sources);
        }
        if (selectionName == `${Paladin.name}-fighting-style`) {
            const fightingStyles = [...Paladin.#fightingStyles];
            for (const fightingStyle of fightingStyles) {
                fightingStyle.html = Paladin.#getFightingStyleHtml(fightingStyle.title, fightingStyle.content);
            }
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            return character.getSelectionOptions(
                fightingStyles, selectedValues, [], "Fighting style (choose 1) ...", true);
        }
        for (let i = 3; i <= 20; i++) {
            if (selectionName == `${Paladin.name}-level-${i}-spells`) {
                const spellCount = Paladin.#getSpellCount(i);
                const maxSpellLevel = Paladin.#getMaxSpellLevel(i);
                return character.getSpellSelectionOptions(
                    i, classIndex, selectionName, sources, 0, spellCount, maxSpellLevel);
            }
        }
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const modifiers = [];
        const level = Number(character.classes.find(c => c.value == Paladin.name).level);
        if (level < 1) {
            character.removeSelection(`${Paladin.name}-skills`);
        }
        if (level < 2) {
            character.removeSelection(`${Paladin.name}-fighting-style`);
        }
        for (let i = level + 1; i <= 20; i++) {
            character.removeSelection(`${Paladin.name}-level-${i}-spells`);
        }

        modifiers.push({
            name: `${Paladin.name}-spell-casting-class`,
            title: "Spell casting class",
            value: `${Paladin.name}:charisma`,
            target: "spell-casting-class"
        });
        modifiers.push({
            name: `${Paladin.name}-multiclass-spellcaster-level`,
            title: "Multiclass spell caster level",
            value: Math.floor(level/2),
            target: "multiclass-spellcaster-level"
        });
        modifiers.push({
            name: `${Paladin.name}-armor-proficiency-light-armor`,
            title: "Armor proficiency",
            value: "light-armor",
            target: "armor-proficiency"
        });
        modifiers.push({
            name: `${Paladin.name}-armor-proficiency-medium-armor`,
            title: "Armor proficiency",
            value: "medium-armor",
            target: "armor-proficiency"
        });
        modifiers.push({
            name: `${Paladin.name}-armor-proficiency-shield`,
            title: "Armor proficiency",
            value: "shield",
            target: "armor-proficiency"
        });
        modifiers.push({
            name: `${Paladin.name}-weapon-type-proficiency-simple-melee`,
            title: "Weapon proficiency",
            value: "simple-melee",
            target: "weapon-proficiency"
        });
        modifiers.push({
            name: `${Paladin.name}-weapon-type-proficiency-simple-ranged`,
            title: "Weapon proficiency",
            value: "simple-ranged",
            target: "weapon-proficiency"
        });
        modifiers.push({
            name: `${Paladin.name}-weapon-type-proficiency-martial-melee`,
            title: "Weapon proficiency",
            value: "martial-melee",
            target: "weapon-proficiency"
        });
        modifiers.push({
            name: `${Paladin.name}-weapon-type-proficiency-martial-ranged`,
            title: "Weapon proficiency",
            value: "martial-ranged",
            target: "weapon-proficiency"
        });

        if (character.classes[0].value == Paladin.name) {
            modifiers.push({
                name: `${Paladin.name}-armor-proficiency-heavy-armor`,
                title: "Armor proficiency",
                value: "heavy-armor",
                target: "armor-proficiency"
            });
            modifiers.push({
                name: `${Paladin.name}-saving-throw-proficiency-wisdom`,
                title: "Saving throw proficiency",
                value: "wisdom",
                target: "saving-throw-proficiency"
            });
            modifiers.push({
                name: `${Paladin.name}-saving-throw-proficiency-charisma`,
                title: "Saving throw proficiency",
                value: "charisma",
                target: "saving-throw-proficiency"
            });

            const skillProficiencies = character.selections.find(s => s.name == `${Paladin.name}-skills`)?.values ?? [];
            for (const skillProficiency of skillProficiencies) {
                if (skillProficiency.value) {
                    modifiers.push({
                        name: `${Paladin.name}-skill-proficiency-${skillProficiency.value}`,
                        title: "Skill proficiency",
                        value: skillProficiency.value,
                        target: "skill-proficiency"
                    });
                }
            }
        }

        let fightingStyle = null;
        const fightingStyles = character.selections.find(o => o.name == `${Paladin.name}-fighting-style`)?.values ?? [];
        if (fightingStyles.length > 0) {
            fightingStyle = fightingStyles[0];
        }
        if (fightingStyle?.value == "defense") {
            const armorTypes = ["light-armor", "medium-armor", "heavy-armor"];
            const hasArmor = character.equipment.some(e =>
                e.isEquipped
                && e.properties
                && e.properties.some(p => p.name == "armor-type" && armorTypes.includes(p.value)));
            if (hasArmor) {
                modifiers.push({
                    name: `${Paladin.name}-fighting-style-${fightingStyle.value}-armor-class-bonus`,
                    target: "armor-class",
                    value: 1,
                    title: `Fighting style - ${fightingStyle.text}`
                });
            }
        }
        if (fightingStyle?.value == "two-weapon-fighting") {
            modifiers.push({
                name: `${Paladin.name}-fighting-style-${fightingStyle.value}-off-hand-damage-bonus`,
                target: "off-hand-ability-modifier-damage",
                value: true,
                title: `Fighting style - ${fightingStyle.text}`
            });
        }

        if (level >= 6) {
            modifiers.push({
                name: `${Paladin.name}-aura-of-protection-saving-throw-strength`,
                target: "saving-throw:strength",
                value: 1,
                title: "Aura of Protection"
            });
            modifiers.push({
                name: `${Paladin.name}-aura-of-protection-saving-throw-intelligence`,
                target: "saving-throw:intelligence",
                value: 1,
                title: "Aura of Protection"
            });
            modifiers.push({
                name: `${Paladin.name}-aura-of-protection-saving-throw-wisdom`,
                target: "saving-throw:wisdom",
                value: 1,
                title: "Aura of Protection"
            });
            modifiers.push({
                name: `${Paladin.name}-aura-of-protection-saving-throw-dexterity`,
                target: "saving-throw:dexterity",
                value: 1,
                title: "Aura of Protection"
            });
            modifiers.push({
                name: `${Paladin.name}-aura-of-protection-saving-throw-constitution`,
                target: "saving-throw:constitution",
                value: 1,
                title: "Aura of Protection"
            });
            modifiers.push({
                name: `${Paladin.name}-aura-of-protection-saving-throw-charisma`,
                target: "saving-throw:charisma",
                value: 1,
                title: "Aura of Protection"
            });
        }

        if (level >= 11) {
            modifiers.push({
                name: `${Paladin.name}-improved-divine-smite`,
                target: "additional-damage-dice",
                value: "1d8:radiant",
                title: "Improved Divine Smite",
                conditions: [
                    {
                        name: "weapon-type",
                        values: ["simple-melee", "martial-melee"]
                    }
                ]
            });
        }

        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}`;
                modifier.sourcePropertyValue = Paladin.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == Paladin.name).level);

        // Divine Sense
        const charismaModifier = character.getAbilityScoreModifier("charisma");
        const divineSenseUses = level + Number(charismaModifier);
        const divineSenseUseLabel = (divineSenseUses < 2) ? "1 time" : `${divineSenseUses} times`;
        const divineSenseHtml = `
            <p>
                The presence of strong evil registers on your senses like a noxious odor, and powerful good rings like heavenly music in your ears. As an action, you can open your awareness to detect such forces. Until the end of your next turn, you know the location of any celestial, fiend, or undead within 60 feet of you that is not behind total cover. You know the type (celestial, fiend, or undead) of any being whose presence you sense, but not its identity (the vampire Count Strahd von Zarovich, for instance). Within the same radius, you also detect the presence of any place or object that has been consecrated or desecrated, as with the hallow spell.
            </p>
            <p>
                You can use this feature ${divineSenseUseLabel}. When you finish a long rest, you regain all expended uses.
            </p>
        `;
        const divineSense = character.getFeatureCard(`${Paladin.name}-divine-sense`, "Divine Sense", divineSenseHtml);
        divineSense.useInfo = { reset: "long-rest", uses: divineSenseUses };
        tempFeatures.push(divineSense);

        // Lay on Hands
        const layOnHandsHp = 5 * level;
        const layOnHandsHtml = `
            <p>
                Your blessed touch can heal wounds. You have a pool of healing power that replenishes when you take a long rest. With that pool, you can restore ${layOnHandsHp} hit points.
            <p>
            </p>
            <p>
                As an action, you can touch a creature and draw power from the pool to restore a number of hit points to that creature, up to the maximum amount remaining in your pool.
            </p>
            <p>
                Alternatively, you can expend 5 hit points from your pool of healing to cure the target of one disease or neutralize one poison affecting it. You can cure multiple diseases and neutralize multiple poisons with a single use of Lay on Hands, expending hit points separately for each one.
            </p>
            <p>
                This feature has no effect on undead and constructs.
            </p>
        `;
        const layOnHands = character.getFeatureCard(`${Paladin.name}-lay-on-hands`, "Lay on Hands", layOnHandsHtml);
        layOnHands.useInfo = { reset: "long-rest", uses: 1 };
        tempFeatures.push(layOnHands);

        // Fighting Style
        if (level >= 2) {
            let fightingStyle = null;
            const fightingStyles = character.selections.find(o => o.name == `${Paladin.name}-fighting-style`)?.values ?? [];
            if (fightingStyles.length > 0) {
                fightingStyle = fightingStyles[0];
            }
            if (fightingStyle) {
                const fightingStyleTitle = `Fighting style - ${fightingStyle.text}`
                const fightingStyleHtml = `<p>${Paladin.#fightingStyles.find(fs => fs.name == fightingStyle.value).content}</p>`;
                tempFeatures.push(
                    character.getFeatureCard(`${Paladin.name}-fighting-style`, fightingStyleTitle, fightingStyleHtml));
            }
        }
        
        // Divine Smite
        if (level >= 2) {
            const divineSmiteHtml = `
                <p>
                    When you hit a creature with a melee weapon attack, you can expend one spell slot to deal radiant damage to the target, in addition to the weapon’s damage. The extra damage is 2d8 for a 1st-level spell slot, plus 1d8 for each spell level higher than 1st, to a maximum of 5d8. The damage increases by 1d8 if the target is an undead or a fiend, to a maximum of 6d8.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Paladin.name}-divine-smite`, "Divine Smite", divineSmiteHtml));
        }

        // Divine Health
        if (level >= 3) {
            const divineHealthHtml = `
                <p>
                    The divine magic flowing through you makes you immune to disease.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Paladin.name}-divine-health`, "Divine Health", divineHealthHtml));
        }

        // Channel Divinity
        if (level >= 3) {
            const channelDivinityHtml = `
                <p>
                    Your oath allows you to channel divine energy to fuel magical effects. Each Channel Divinity option provided by your oath explains how to use it.
                </p>
                <p>
                    When you use your Channel Divinity, you choose which option to use. You must then finish a short or long rest to use your Channel Divinity again.
                </p>
                <p>
                    Some Channel Divinity effects require saving throws. When you use such an effect from this class, the DC equals your paladin spell save DC.
                </p>
            `;
            const channelDivinity = character.getFeatureCard(`${Paladin.name}-channel-divinity`, "Channel Divinity", channelDivinityHtml);
            channelDivinity.useInfo = { reset: "short-rest", uses: 1 };
            tempFeatures.push(channelDivinity);
        }

        // Extra Attack
        if (level >= 5) {
            const extraAttackHtml = `
                <p>
                    You can attack twice, instead of once, whenever you take the Attack action on your turn.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Paladin.name}-extra-attack`, "Extra attack", extraAttackHtml));
        }

        // Aura of Protection
        if (level >= 6) {
            let auraOfProtectionRange = 10;
            if (level >= 18) {
                auraOfProtectionRange = 30;
            }
            let auraBonus = Number(charismaModifier);
            if (auraBonus < 1) {
                auraBonus = 1;
            }
            const auraOfProtectionHtml = `
                <p>
                    Whenever you or a friendly creature within ${auraOfProtectionRange} feet of you must make a saving throw, the creature gains a +${auraBonus} bonus to the saving throw. You must be conscious to grant this bonus.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${Paladin.name}-aura-of-protection`, "Aura of Protection", auraOfProtectionHtml));
        }

        // Aura of Courage
        if (level >= 10) {
            let auraOfCourageRange = 10;
            if (level >= 18) {
                auraOfCourageRange = 30;
            }
            const auraOfCourageHtml = `
                <p>
                    You and friendly creatures within ${auraOfCourageRange} feet of you can’t be frightened while you are conscious.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${Paladin.name}-aura-of-courage`, "Aura of Courage", auraOfCourageHtml));
        }

        // Improved Divine Smite
        if (level >= 11) {
            const improvedDivineSmiteHtml = `
                <p>
                    You are so suffused with righteous might that all your melee weapon strikes carry divine power with them. Whenever you hit a creature with a melee weapon, the creature takes an extra 1d8 radiant damage.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${Paladin.name}-improved-divine-smite`, "Improved Divine Smite", improvedDivineSmiteHtml));
        }

        // Cleansing Touch
        if (level >= 14) {
            let cleansingTouchUses = Number(charismaModifier);
            if (cleansingTouchUses < 1) {
                cleansingTouchUses = 1;
            }
            const cleansingTouchUseLabel = (cleansingTouchUses < 2) ? "1 time" : `${cleansingTouchUses} times`;
            const cleansingTouchHtml = `
                <p>
                    You can use your action to end one spell on yourself or on one willing creature that you touch.
                </p>
                <p>
                    You can use this feature ${cleansingTouchUseLabel}. You regain expended uses when you finish a long rest.
                </p>
            `;
            const cleansingTouch = character.getFeatureCard(
                `${Paladin.name}-cleansing-touch`, "Cleansing Touch", cleansingTouchHtml);
            cleansingTouch.useInfo = { reset: "long-rest", uses: cleansingTouchUses };
            tempFeatures.push(cleansingTouch);
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}`;
            feature.sourcePropertyValue = Paladin.name;
            feature.cardSource = Paladin.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {
        const spellSelectionInfo = character.getSpellSelectionInfo(Paladin.name);
        const replacedSpells = [];
        const selectedSpells = spellSelectionInfo
            .filter(i => !i.isReplacedSpellSelection && !replacedSpells.includes(i.spell.value))
            .map(i => i.spell.value);
        for (const spell of selectedSpells) {
            spells.push(spell);
        }
    }

    static getSpellCastingInfo(character, allSpells) {
        const level = Number(character.classes.find(c => c.value == Paladin.name).level);
        if (level < 3) {
            return null;
        }
        const isMultiClassSpellCaster = character.isMultiClassSpellCaster();
        let maxSpellLevel = 1;
        if (isMultiClassSpellCaster) {
            maxSpellLevel = character.getMultiClassMaxSpellLevel();
        }
        else {
            maxSpellLevel = Paladin.#getMaxSpellLevel(level);
        }
        const spellSelectionInfo = character.getSpellSelectionInfo(Paladin.name);
        const replacedSpells = [];
        let selectedSpells = spellSelectionInfo
            .filter(i => !i.isReplacedSpellSelection && !replacedSpells.includes(i.spell.value))
            .map(i => i.spell.value);
        selectedSpells = allSpells.filter(s => selectedSpells.includes(s.name));
        const spellLevels = [];
        for (let i = 1; i <= maxSpellLevel; i++) {
            let spellLevelSlots = 0;
            if (isMultiClassSpellCaster) {
                spellLevelSlots = character.getMulticlassSpellSlotsForSpellLevel(i);
            }
            else {
                spellLevelSlots = Paladin.#getSlotsForSpellLevel(level, i);
            }
            const levelSpells = selectedSpells.filter(s => s.level == i).map(s => ({ title: s.title, alwaysPrepared: false }));
            spellLevels.push({
                level: i,
                slots: spellLevelSlots,
                spells: levelSpells
            });
        }
        const charismaModifier = Number(character.getAbilityScoreModifier("charisma"));
        let numberOfSpellsToPrepare = Math.floor((level / 2) + charismaModifier);
        if (numberOfSpellsToPrepare < 1) {
            numberOfSpellsToPrepare = 1;
        }
        return {
            title: `${Paladin.title} spells`,
            prepareSpells: true,
            spellLevels: spellLevels,
            numberOfSpellsToPrepare: numberOfSpellsToPrepare
        };
    }

    static #getSkillSelectionOptions(character, sources) {
        const paladinSkills = ["athletics", "insight", "intimidation", "medicine", "persuasion", "religion"];
        let skills = [...sources.find(s => s.name == "skills").options];
        skills = skills.filter(s => paladinSkills.includes(s.name));
        for (const skill of skills) {
            skill.data = skill.ability;
        }
        const selectedValues = character.selections.find(s => s.name == `${Paladin.name}-skills`)?.values ?? [];
        const selectedElsewhere = character.modifiers
            .filter(m => m.target == "skill-proficiency" && !selectedValues.some(sv => sv.value == m.value))
            .map(m => m.value);
        const options = character.getSelectionOptions(skills, selectedValues, selectedElsewhere, "Skills (choose 2) ...");
        for (const option of options) {
            option.noteText = option.data;
        }
        return options;
    }

    static #fightingStyles = [
        { name: "defense", title: "Defense", content: "While you are wearing armor, you gain a +1 bonus to AC." },
        { name: "dueling", title: "Dueling", content: "When you are wielding a melee weapon in one hand and no other weapons, you gain a +2 bonus to damage rolls with that weapon." },
        { name: "great-weapon-fighting", title: "Great Weapon Fighting", content: "When you roll a 1 or 2 on a damage die for an attack you make with a melee weapon that you are wielding with two hands, you can reroll the die and must use the new roll, even if the new roll is a 1 or a 2. The weapon must have the two-handed or versatile property for you to gain this benefit." },
        { name: "protection", title: "Protection", content: "When a creature you can see attacks a target other than you that is within 5 feet of you, you can use your reaction to impose disadvantage on the attack roll. You must be wielding a shield." }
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

    static #getSpellCount(level) {
        if ([7, 11, 13, 15, 19].includes(level)) {
            return 1;
        }
        if ([9, 17].includes(level)) {
            return 2;
        }
        if ([3, 5].includes(level)) {
            return 3;
        }
        return 0;
    }

    static #getMaxSpellLevel(level) {
        const slot = Paladin.spellSlots.find(ss => ss.level == level);
        if (slot) {
            return Math.max(...slot.spellLevels.map(sl => Number(sl.spellLevel)));
        }
        return 1;
    }

    static #spellSlots;
    static get spellSlots() {
        if (!Paladin.#spellSlots) {
            const spellSlots = [];
            spellSlots.push(Paladin.#addSpellLevel(1, []));
            spellSlots.push(Paladin.#addSpellLevel(2, []));
            spellSlots.push(Paladin.#addSpellLevel(3, [3]));
            spellSlots.push(Paladin.#addSpellLevel(4, [3]));
            spellSlots.push(Paladin.#addSpellLevel(5, [4, 2]));
            spellSlots.push(Paladin.#addSpellLevel(6, [4, 2]));
            spellSlots.push(Paladin.#addSpellLevel(7, [4, 3]));
            spellSlots.push(Paladin.#addSpellLevel(8, [4, 3]));
            spellSlots.push(Paladin.#addSpellLevel(9, [4, 3, 2]));
            spellSlots.push(Paladin.#addSpellLevel(10, [4, 3, 2]));
            spellSlots.push(Paladin.#addSpellLevel(11, [4, 3, 3]));
            spellSlots.push(Paladin.#addSpellLevel(12, [4, 3, 3]));
            spellSlots.push(Paladin.#addSpellLevel(13, [4, 3, 3, 1]));
            spellSlots.push(Paladin.#addSpellLevel(14, [4, 3, 3, 1]));
            spellSlots.push(Paladin.#addSpellLevel(15, [4, 3, 3, 2]));
            spellSlots.push(Paladin.#addSpellLevel(16, [4, 3, 3, 2]));
            spellSlots.push(Paladin.#addSpellLevel(17, [4, 3, 3, 3, 1]));
            spellSlots.push(Paladin.#addSpellLevel(18, [4, 3, 3, 3, 1]));
            spellSlots.push(Paladin.#addSpellLevel(19, [4, 3, 3, 3, 2]));
            spellSlots.push(Paladin.#addSpellLevel(20, [4, 3, 3, 3, 2]));
            Paladin.#spellSlots = spellSlots;
        }
        return Paladin.#spellSlots;
    }

    static #addSpellLevel(level, spellLevelsIn) {
        const spellLevels = [];
        for (let i = 0; i < spellLevelsIn.length; i++) {
            spellLevels.push({
                spellLevel: i + 1,
                slots: spellLevelsIn[i]
            })
        }
        return {
            level: level,
            spellLevels: spellLevels
        };
    }

    static #getSlotsForSpellLevel(level, spellLevel) {
        const slot = Paladin.spellSlots.find(ss => ss.level == level);
        if (slot) {
            return slot.spellLevels.find(sl => sl.spellLevel == spellLevel)?.slots ?? 0;
        }
        return 0;
    }
}
