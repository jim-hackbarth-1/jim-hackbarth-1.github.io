
export class Sorcerer {

    static get name() {
        return "sorcerer";
    }

    static get title() {
        return "Sorcerer";
    }

    static get htmlPath() {
        return "dnd-5e-core/classes/sorcerer.html";
    }

    static get hitDieSize() {
        return 6;
    }

    static get startingEquipment() {
        return `
            <ul>
                <li>(a) a light crossbow and 20 bolts or (b) any simple weapon</li>
                <li>(a) a component pouch or (b) an arcane focus</li>
                <li>(a) a dungeoneer’s pack or (b) an explorer’s pack</li>
                <li>Two daggers</li>
            </ul>
        `;
    }

    static get startingGold() {
        return "3d4 x 10 gp";
    }

    static getMulticlassEligibility(character) {
        const charisma = Number(character.getAbilityScore("charisma"));
        if (charisma >= 13) {
            return {
                isEligible: true,
                ineligibilityReason: null
            };
        }
        return {
            isEligible: false,
            ineligibilityReason: "Charisma >= 13 required"
        };
    }

    static get subClassTitle() {
        return "Sorcerous Origin";
    }

    static get subClassLevel() {
        return 1;
    }

    static get abilityScoreImprovementLevels() {
        return [4, 8, 12, 16, 19];
    }

    static getSelections(character, classIndex) {
        let selections = [];
        const level = Number(character.classes.find(c => c.value == Sorcerer.name).level);
        if (Number(classIndex) == 0) {
            selections.push(character.getSelection(
                character.selections, `${Sorcerer.name}-skill-proficiencies`, "Skill Proficiencies", 2, [{ name: "skills" }]));
        }
        if (level >= 3) {
            selections.push(Sorcerer.#getMetaMagicSelection(character, 3));
        }
        if (level >= 10) {
            selections.push(Sorcerer.#getMetaMagicSelection(character, 10));
        }
        if (level >= 17) {
            selections.push(Sorcerer.#getMetaMagicSelection(character, 17));
        }
        for (let i = 1; i <= 20; i++) {
            if (level >= i) {
                const cantripCount = Sorcerer.#getCantripCount(i);
                const spellCount = Sorcerer.#getSpellCount(i);
                selections.push(character.getSpellSelection(i, classIndex, cantripCount, spellCount, true));
            }
        }  
        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        if (selectionName == `${Sorcerer.name}-skill-proficiencies`) {
            return Sorcerer.#getSkillSelectionOptions(character, sources);
        }
        if (selectionName == `${Sorcerer.name}-metamagic-level-3`) {
            return Sorcerer.#getMetaMagicSelectionOptions(character, 3);
        }
        if (selectionName == `${Sorcerer.name}-metamagic-level-10`) {
            return Sorcerer.#getMetaMagicSelectionOptions(character, 10);
        }
        if (selectionName == `${Sorcerer.name}-metamagic-level-17`) {
            return Sorcerer.#getMetaMagicSelectionOptions(character, 17);
        }
        for (let i = 1; i <= 20; i++) {
            let selectionNames = [
                `${Sorcerer.name}-level-${i}-cantrips`,
                `${Sorcerer.name}-level-${i}-spells`,
                `${Sorcerer.name}-level-${i}-replaced-spell`,
                `${Sorcerer.name}-level-${i}-replacement-spell`
            ]
            if (selectionNames.includes(selectionName)) {
                const cantripCount = Sorcerer.#getCantripCount(i);
                const spellCount = Sorcerer.#getSpellCount(i);
                const maxSpellLevel = Sorcerer.#getMaxSpellLevel(i);
                return character.getSpellSelectionOptions(
                    i, classIndex, selectionName, sources, cantripCount, spellCount, maxSpellLevel);
            }
        }
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const modifiers = [];
        const level = Number(character.classes.find(c => c.value == Sorcerer.name).level);
        for (let i = level + 1; i <= 20; i++) {
            character.removeSelection(`${Sorcerer.name}-level-${i}-cantrips`);
            character.removeSelection(`${Sorcerer.name}-level-${i}-spells`);
            character.removeSelection(`${Sorcerer.name}-level-${i}-replaced-spell`);
            character.removeSelection(`${Sorcerer.name}-level-${i}-replacement-spell`);
        }

        if (level >= 1) {
            modifiers.push({
                name: `${Sorcerer.name}-spell-casting-class`,
                title: "Spell casting class",
                value: `${Sorcerer.name}:charisma`,
                target: "spell-casting-class"
            });
            modifiers.push({
                name: `${Sorcerer.name}-multiclass-spellcaster-level`,
                title: "Multiclass spell caster level",
                value: level,
                target: "multiclass-spellcaster-level"
            });
        }

        if (Number(classIndex) == 0) {
            modifiers.push({
                name: `${Sorcerer.name}-weapon-proficiency-dagger`,
                title: "Weapon proficiency",
                value: "dagger",
                target: "weapon-proficiency"
            });
            modifiers.push({
                name: `${Sorcerer.name}-weapon-proficiency-dart`,
                title: "Weapon proficiency",
                value: "dart",
                target: "weapon-proficiency"
            });
            modifiers.push({
                name: `${Sorcerer.name}-weapon-proficiency-sling`,
                title: "Weapon proficiency",
                value: "sling",
                target: "weapon-proficiency"
            });
            modifiers.push({
                name: `${Sorcerer.name}-weapon-proficiency-quarterstaff`,
                title: "Weapon proficiency",
                value: "quarterstaff",
                target: "weapon-proficiency"
            });
            modifiers.push({
                name: `${Sorcerer.name}-weapon-proficiency-crossbow-light`,
                title: "Weapon proficiency",
                value: "crossbow-light",
                target: "weapon-proficiency"
            });
            modifiers.push({
                name: `${Sorcerer.name}-saving-throw-proficiency-constitution`,
                title: "Saving throw proficiency: Constitution",
                value: "constitution",
                target: "saving-throw-proficiency"
            });
            modifiers.push({
                name: `${Sorcerer.name}-saving-throw-proficiency-charisma`,
                title: "Saving throw proficiency: Charisma",
                value: "charisma",
                target: "saving-throw-proficiency"
            });
        }

        const skillProficiencies = character.selections.find(
            s => s.name == `${Sorcerer.name}-skill-proficiencies`)?.values ?? [];
        for (const skillProficiency of skillProficiencies) {
            if (skillProficiency.value) {
                modifiers.push({
                    name: `${Sorcerer.name}-skill-proficiency-${skillProficiency.value}`,
                    title: "Skill proficiency",
                    value: skillProficiency.value,
                    target: "skill-proficiency"
                });
            }
        }

        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}`;
                modifier.sourcePropertyValue = Sorcerer.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == Sorcerer.name).level);
        const charismaModifier = Number(character.getAbilityScoreModifier("charisma"));

        // Sorcery Points
        if (level >= 2) {
            const sorceryPointsHtml = `
                <p>
                    You tap into a deep wellspring of magic within yourself. This wellspring is represented by sorcery points, which allow you to create a variety of magical effects.
                </p>
                <p>
                    You have ${level} sorcery points and you regain all spent sorcery points when you finish a long rest.
                </p>
                <p>
                    (Additional details under Supplemental Materials.)
                </p>
            `;
            const sorceryPoints = character.getFeatureCard(`${Sorcerer.name}-sorcery-points`, "Sorcery Points", sorceryPointsHtml);
            sorceryPoints.useInfo = { reset: "short-rest", uses: level };
            tempFeatures.push(sorceryPoints);

            const supplementHtml = `
                <h4>Font of magic</h4>
                <p>
                    You tap into a deep wellspring of magic within yourself. This wellspring is represented by sorcery points, which allow you to create a variety of magical effects.
                </p>
                <p>
                    You have ${level} sorcery points and you regain all spent sorcery points when you finish a long rest.
                </p>
                <h4>Flexible Casting</h4>
                <p>
                    You can use your sorcery points to gain additional spell slots, or sacrifice spell slots to gain additional sorcery points. You learn other ways to use your sorcery points as you reach higher levels.
                <p>
                </p>
                <p>
                    Creating Spell Slots. You can transform unexpended sorcery points into one spell slot as a bonus action on your turn. The Creating Spell Slots table shows the cost of creating a spell slot of a given level. You can create spell slots no higher in level than 5th.
                </p>
                <p>
                    Any spell slot you create with this feature vanishes when you finish a long rest.
                </p>
                <p>
                    <table>
                        <caption>Creating Spell Slots</caption>
                        <tr>
                            <th class="no-wrap">Spell Slot Level</th>
                            <th>Sorcery Point Cost</th>
                        </tr>
                        <tr>
                            <td>1st</td>
                            <td>2</td>
                        </tr>
                        <tr>
                            <td>2nd</td>
                            <td>3</td>
                        </tr>
                        <tr>
                            <td>3rd</td>
                            <td>5</td>
                        </tr>
                        <tr>
                            <td>4th</td>
                            <td>6</td>
                        </tr>
                        <tr>
                            <td>5th</td>
                            <td>7</td>
                        </tr>
                    </table>
                </p>
                <p>
                    Converting a Spell Slot to Sorcery Points. As a bonus action on your turn, you can expend one spell slot and gain a number of sorcery points equal to the slot’s level.
                </p>
            `;
            const supplement = character.getFeatureCard(`${Sorcerer.name}-sorcery-points-supplement`, "Sorcery Points", supplementHtml);
            supplement.isSupplement = true;
            tempFeatures.push(supplement);
        }

        // Metamagic
        if (level >= 3) {
            const metaMagicHtml = `
                <p>
                    You gain the ability to twist your spells to suit your needs.
                </p>
                <p>
                    You can use only one Metamagic option on a spell when you cast it, unless otherwise noted.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${Sorcerer.name}-metamagic`, "Metamagic", metaMagicHtml));
        }

        // Metamagic options
        const metaMagicSelections = character.selections.filter(s => s.name.startsWith(`${Sorcerer.name}-metamagic`));
        for (const metaMagicSelection of metaMagicSelections) {
            const values = metaMagicSelection.values ?? [];
            for (const value of values) {
                if (value.value) {
                    const metaMagicOption = Sorcerer.#metamagicOptions.find(mo => mo.name == value.value);
                    let metaMagicContent = metaMagicOption.content;
                    if (metaMagicOption.name == "careful-spell") {
                        const careFulSpellReplaced = "a number of those creatures up to your Charisma modifier (minimum of one creature)";
                        let carefulSpellReplacement = "one creature";
                        let careFulSpellMod = charismaModifier;
                        if (careFulSpellMod < 1) {
                            careFulSpellMod = 1;
                        }
                        if (careFulSpellMod > 1) {
                            carefulSpellReplacement = `up to ${careFulSpellMod} creatures`;
                        }
                        metaMagicContent = metaMagicContent.replace(careFulSpellReplaced, carefulSpellReplacement);
                    }
                    if (metaMagicOption.name == "empowered-spell") {
                        const empoweredSpellReplaced = "a number of the damage dice up to your Charisma modifier (minimum of one)";
                        let empoweredSpellReplacement = "one damage die";
                        let empoweredSpellMod = charismaModifier;
                        if (empoweredSpellMod < 1) {
                            empoweredSpellMod = 1;
                        }
                        if (empoweredSpellMod > 1) {
                            empoweredSpellReplacement = `up to ${empoweredSpellMod} of the damage dice`;
                        }
                        metaMagicContent = metaMagicContent.replace(empoweredSpellReplaced, empoweredSpellReplacement);
                    }
                    tempFeatures.push(character.getFeatureCard(
                        `${Sorcerer.name}-metamagic-option-${metaMagicOption.name}`, `Metamagic - ${metaMagicOption.title}`, metaMagicContent));
                }
            }
        }

        // Sorcerous Restoration
        if (level >= 20) {
            const sorcerousRestorationHtml = `
                <p>
                    You regain 4 expended sorcery points whenever you finish a short rest.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${Sorcerer.name}-sorcerous-restoration`, "Sorcerous Restoration", sorcerousRestorationHtml));
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}`;
            feature.sourcePropertyValue = Sorcerer.name;
            feature.cardSource = Sorcerer.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {
        const spellSelectionInfo = character.getSpellSelectionInfo(Sorcerer.name);
        const replacedSpells = spellSelectionInfo.filter(i => i.isReplacedSpellSelection).map(i => i.spell.value);
        const selectedSpells = spellSelectionInfo
            .filter(i => !i.isReplacedSpellSelection && !replacedSpells.includes(i.spell.value))
            .map(i => i.spell.value);
        for (const spell of selectedSpells) {
            spells.push(spell);
        }
    }

    static getSpellCastingInfo(character, allSpells) {
        const level = Number(character.classes.find(c => c.value == Sorcerer.name).level);
        if (!level) {
            return null;
        }
        const isMultiClassSpellCaster = character.isMultiClassSpellCaster();
        let maxSpellLevel = 1;
        if (isMultiClassSpellCaster) {
            maxSpellLevel = character.getMultiClassMaxSpellLevel();
        }
        else {
            maxSpellLevel = Sorcerer.#getMaxSpellLevel(level);
        }
        const spellSelectionInfo = character.getSpellSelectionInfo(Sorcerer.name);
        const replacedSpells = spellSelectionInfo.filter(i => i.isReplacedSpellSelection).map(i => i.spell.value);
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
                spellLevelSlots = Sorcerer.#getSlotsForSpellLevel(level, i);
            }
            const levelSpells = selectedSpells.filter(s => s.level == i).map(s => ({ title: s.title, alwaysPrepared: true }));
            spellLevels.push({
                level: i,
                slots: spellLevelSlots,
                spells: levelSpells
            });
        }
        return {
            title: `${Sorcerer.title} spells`,
            prepareSpells: false,
            spellLevels: spellLevels
        };
    }

    static #getSkillSelectionOptions(character, sources) {
        let skills = [...sources.find(s => s.name == "skills").options];
        const sorcererSkills = ["arcana", "deception", "insight", "intimidation", "persuasion", "religion"];
        skills = skills.filter(s => sorcererSkills.includes(s.name));
        for (const skill of skills) {
            skill.data = skill.ability;
        }
        const selectedValues = character.selections.find(s => s.name == `${Sorcerer.name}-skill-proficiencies`)?.values ?? [];
        const selectedElsewhere = character.modifiers
            .filter(m => m.target == "skill-proficiency" && !selectedValues.some(sv => sv.value == m.value))
            .map(m => m.value);
        const options = character.getSelectionOptions(
            skills, selectedValues, selectedElsewhere, "Skill Proficiencies (choose 2) ...");
        for (const option of options) {
            option.noteText = option.data;
        }
        return options;
    }

    static #getMetaMagicSelection(character, level) {
        const selectionName = `${Sorcerer.name}-metamagic-level-${level}`;
        const currentSelections = character.selections.find(s => s.name == selectionName)?.values ?? [];
        const maxSelections = (level == 3) ? 2 : 1;
        if (currentSelections.length == 0) {
            currentSelections.push({
                value: null,
                text: `Metamagic - Level ${level} (choose ${maxSelections}) ...`
            });
        }
        return {
            name: selectionName,
            title: `Metamagic - Level ${level}`,
            maxSelections: maxSelections,
            currentSelections: currentSelections
        };
    }

    static #getMetaMagicSelectionOptions(character, level) {
        const metaMagicOptions = [...Sorcerer.#metamagicOptions];
        for (const option of metaMagicOptions) {
            option.html = Sorcerer.#getMetaMagicHtml(option.title, option.content);
        }
        const selectedValues = character.selections.find(s => s.name == `${Sorcerer.name}-metamagic-level-${level}`)?.values ?? [];
        const selectedElsewhere = [];
        const selectedElsewhereSelections = character.selections.filter(s =>
            s.name.startsWith(`${Sorcerer.name}-metamagic`)
            && s.name != `${Sorcerer.name}-metamagic-level-${level}`);
        for (const selection of selectedElsewhereSelections) {
            for (const selectionValue of selection.values ?? []) {
                if (selectionValue.value) {
                    selectedElsewhere.push(selectionValue);
                }
            }
        }
        const maxSelections = (level == 3) ? 2 : 1;
        return character.getSelectionOptions(
            metaMagicOptions, selectedValues, selectedElsewhere, `Metamagic - Level ${level} (choose ${maxSelections}) ...`, true);
    }

    static #metamagicOptions = [
        {
            name: "careful-spell",
            title: "Careful Spell",
            content: `
                <p>
                    When you cast a spell that forces other creatures to make a saving throw, you can protect some of those creatures from the spell’s full force. To do so, you spend 1 sorcery point and choose a number of those creatures up to your Charisma modifier (minimum of one creature). A chosen creature automatically succeeds on its saving throw against the spell.
                </p>
            `
        },
        {
            name: "distant-spell",
            title: "Distant Spell",
            content: `
                <p>
                    When you cast a spell that has a range of 5 feet or greater, you can spend 1 sorcery point to double the range of the spell.
                </p>
                <p>
                    When you cast a spell that has a range of touch, you can spend 1 sorcery point to make the range of the spell 30 feet.
                </p>
            `
        },
        {
            name: "empowered-spell",
            title: "Empowered Spell",
            hasCharismaMod: true,
            content: `
                <p>
                    When you roll damage for a spell, you can spend 1 sorcery point to reroll a number of the damage dice up to your Charisma modifier (minimum of one). You must use the new rolls.
                </p>
                <p>
                    You can use Empowered Spell even if you have already used a different Metamagic option during the casting of the spell.
                </p>
            `
        },
        {
            name: "extended-spell",
            title: "Extended Spell",
            content: `
                <p>
                    When you cast a spell that has a duration of 1 minute or longer, you can spend 1 sorcery point to double its duration, to a maximum duration of 24 hours.
                </p>
            `
        },
        {
            name: "heightened-spell",
            title: "Heightened Spell",
            content: `
                <p>
                    When you cast a spell that forces a creature to make a saving throw to resist its effects, you can spend 3 sorcery points to give one target of the spell disadvantage on its first saving throw made against the spell.
                </p>
            `
        },
        {
            name: "quickened-spell",
            title: "Quickened Spell",
            content: `
                <p>
                    When you cast a spell that has a casting time of 1 action, you can spend 2 sorcery points to change the casting time to 1 bonus action for this casting.
                </p>
            `
        },
        {
            name: "subtle-spell",
            title: "Subtle Spell",
            content: `
                <p>
                    When you cast a spell, you can spend 1 sorcery point to cast it without any somatic or verbal components.
                </p>
            `
        },
        {
            name: "twinned-spell",
            title: "Twinned Spell",
            content: `
                <p>
                    When you cast a spell that targets only one creature and doesn’t have a range of self, you can spend a number of sorcery points equal to the spell’s level to target a second creature in range with the same spell (1 sorcery point if the spell is a cantrip).
                </p>
                <p>
                    To be eligible, a spell must be incapable of targeting more than one creature at the spell’s current level. For example, magic missile and scorching ray aren’t eligible, but ray of frost and chromatic orb are.
                </p>
            `
        }
        
    ];

    static #getMetaMagicHtml(title, content) {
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

    static #getCantripCount(level) {
        switch (level) {
            case 1:
                return 4;
            case 4:
                return 1;
            case 10:
                return 1;
        }
        return 0;
    }

    static #getSpellCount(level) {
        switch (level) {
            case 1:
                return 2;
            case 12:
                return 0;
            case 14:
                return 0;
            case 16:
                return 0;
            case 18:
                return 0;
            case 19:
                return 0;
            case 20:
                return 0;
        }
        return 1;
    }

    static #getMaxSpellLevel(level) {
        const slot = Sorcerer.spellSlots.find(ss => ss.level == level);
        if (slot) {
            return Math.max(...slot.spellLevels.map(sl => Number(sl.spellLevel)));
        }
        return 1;
    }

    static #spellSlots;
    static get spellSlots() {
        if (!Sorcerer.#spellSlots) {
            const spellSlots = [];
            spellSlots.push(Sorcerer.#addSpellLevel(1, [2]));
            spellSlots.push(Sorcerer.#addSpellLevel(2, [3]));
            spellSlots.push(Sorcerer.#addSpellLevel(3, [4, 2]));
            spellSlots.push(Sorcerer.#addSpellLevel(4, [4, 3]));
            spellSlots.push(Sorcerer.#addSpellLevel(5, [4, 3, 2]));
            spellSlots.push(Sorcerer.#addSpellLevel(6, [4, 3, 3]));
            spellSlots.push(Sorcerer.#addSpellLevel(7, [4, 3, 3, 1]));
            spellSlots.push(Sorcerer.#addSpellLevel(8, [4, 3, 3, 2]));
            spellSlots.push(Sorcerer.#addSpellLevel(9, [4, 3, 3, 3, 1]));
            spellSlots.push(Sorcerer.#addSpellLevel(10, [4, 3, 3, 3, 2]));
            spellSlots.push(Sorcerer.#addSpellLevel(11, [4, 3, 3, 3, 2, 1]));
            spellSlots.push(Sorcerer.#addSpellLevel(12, [4, 3, 3, 3, 2, 1]));
            spellSlots.push(Sorcerer.#addSpellLevel(13, [4, 3, 3, 3, 2, 1, 1]));
            spellSlots.push(Sorcerer.#addSpellLevel(14, [4, 3, 3, 3, 2, 1, 1]));
            spellSlots.push(Sorcerer.#addSpellLevel(15, [4, 3, 3, 3, 2, 1, 1, 1]));
            spellSlots.push(Sorcerer.#addSpellLevel(16, [4, 3, 3, 3, 2, 1, 1, 1]));
            spellSlots.push(Sorcerer.#addSpellLevel(17, [4, 3, 3, 3, 2, 1, 1, 1, 1]));
            spellSlots.push(Sorcerer.#addSpellLevel(18, [4, 3, 3, 3, 3, 1, 1, 1, 1]));
            spellSlots.push(Sorcerer.#addSpellLevel(19, [4, 3, 3, 3, 3, 2, 1, 1, 1]));
            spellSlots.push(Sorcerer.#addSpellLevel(20, [4, 3, 3, 3, 3, 2, 2, 1, 1]));
            Sorcerer.#spellSlots = spellSlots;
        }
        return Sorcerer.#spellSlots;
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
        const slot = Sorcerer.spellSlots.find(ss => ss.level == level);
        if (slot) {
            return slot.spellLevels.find(sl => sl.spellLevel == spellLevel)?.slots ?? 0;
        }
        return 0;
    }

}
