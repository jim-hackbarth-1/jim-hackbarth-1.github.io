
export class RogueArcaneTrickster {

    static get name() {
        return "rogue-arcane-trickster";
    }

    static get title() {
        return "Arcane Trickster";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/rogue-arcane-trickster.html";
    }

    static get className() {
        return "rogue";
    }

    static getSelections(character, classIndex) {
        let selections = [];
        const level = Number(character.classes.find(c => c.value == "rogue").level);
        for (let i = 3; i <= 20; i++) {
            if (level >= i) {
                const cantripCount = RogueArcaneTrickster.#getCantripCount(i);
                const spellCount = RogueArcaneTrickster.#getSpellCount(i);
                const canReplace = (i == 3) ? false : true;
                selections.push(RogueArcaneTrickster.#getSpellSelection(character, i, classIndex, cantripCount, spellCount, canReplace));
            }
        }
        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        for (let i = 3; i <= 20; i++) {
            let selectionNames = [
                `${RogueArcaneTrickster.name}-level-${i}-cantrips`,
                `${RogueArcaneTrickster.name}-level-${i}-spells`,
                `${RogueArcaneTrickster.name}-level-${i}-replaced-spell`,
                `${RogueArcaneTrickster.name}-level-${i}-replacement-spell`
            ]
            if (selectionNames.includes(selectionName)) {
                let cantripCount = RogueArcaneTrickster.#getCantripCount(i);
                let spellCount = RogueArcaneTrickster.#getSpellCount(i);
                const maxSpellLevel = RogueArcaneTrickster.#getMaxSpellLevel(i);           
                return RogueArcaneTrickster.#getSpellSelectionOptions(
                    character, i, selectionName, sources, cantripCount, spellCount, maxSpellLevel);
            }
        }
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const modifiers = [];
        const level = Number(character.classes.find(c => c.value == "rogue").level);
        for (let i = level + 1; i <= 20; i++) {
            character.removeSelection(`${RogueArcaneTrickster.name}-level-${i}-cantrips`);
            character.removeSelection(`${RogueArcaneTrickster.name}-level-${i}-spells`);
            character.removeSelection(`${RogueArcaneTrickster.name}-level-${i}-replaced-spell`);
            character.removeSelection(`${RogueArcaneTrickster.name}-level-${i}-replacement-spell`);
        }
        if (level >= 3) {
            modifiers.push({
                name: `${RogueArcaneTrickster.name}-spell-casting-class`,
                title: "Spell casting class",
                value: `wizard:intelligence`,
                target: "spell-casting-class"
            });
            modifiers.push({
                name: `${RogueArcaneTrickster.name}-multiclass-spellcaster-level`,
                title: "Multiclass spell caster level",
                value: Math.floor(level / 3),
                target: "multiclass-spellcaster-level"
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}`;
                modifier.sourcePropertyValue = RogueArcaneTrickster.name;
                character.addModifier(modifier);
            }
        } 
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "rogue").level);

        // Mage Hand Legerdemain
        if (level >= 3) {
            const mageHandHtml = `
                <p>
                    When you cast Mage Hand, you can make the spectral hand invisible, and you can perform the following additional tasks with it:
                    <ul>
                        <li>You can stow one object the hand is holding in a container worn or carried by another creature.</li>
                        <li>You can retrieve an object in a container worn or carried by another creature.</li>
                        <li>You can use thieves' tools to pick locks and disarm traps at range.</li>
                        <li>You can perform one of these tasks without being noticed by a creature if you succeed on a Dexterity (Sleight of Hand) check contested by the creature's Wisdom (Perception) check.</li>
                    </ul>
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${RogueArcaneTrickster.name}-mage-hand-legerdemain`, "Mage Hand Legerdemain", mageHandHtml));
        }

        // Magical Ambush
        if (level >= 9) {
            const magicalAmbushHtml = `
                <p>
                    If you are hidden from a creature when you cast a spell on it, the creature has disadvantage on any saving throw it makes against the spell this turn.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${RogueArcaneTrickster.name}-magical-ambush`, "Magical Ambush", magicalAmbushHtml));
        }

        // Versatile Trickster
        if (level >= 13) {
            const versatileTricksterHtml = `
                <p>
                    You gain the ability to distract targets with your Mage Hand. As a bonus action on your turn, you can designate a creature within 5 feet of the spectral hand created by the spell. Doing so gives you advantage on attack rolls against that creature until the end of the turn.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${RogueArcaneTrickster.name}-versatile-trickster`, "Versatile Trickster", versatileTricksterHtml));
        }

        // Spell Thief
        if (level >= 17) {
            const spellThiefHtml = `
                <p>
                    You gain the ability to magically steal the knowledge of how to cast a spell from another spellcaster.
                </p>
                <p>
                    Immediately after a creature casts a spell that targets you or includes you in its area of effect, you can use your reaction to force the creature to make a saving throw with its spellcasting ability modifier. The DC equals your spell save DC. On a failed save, you negate the spell's effect against you, and you steal the knowledge of the spell if it is at least 1st level and of a level you can cast (it doesn't need to be a wizard spell). For the next 8 hours, you know the spell and can cast it using your spell slots. The creature can't cast that spell until the 8 hours have passed.
                </p>
                <p>
                    Once you use this feature, you can't use it again until you finish a long rest.
                </p>
            `;
            const spellThiefAttackInfo = character.getAttackInfo({ target: "dc", attackAbility: "intelligence" });
            tempFeatures.push(character.getFeatureCard(
                `${RogueArcaneTrickster.name}-spell-thief`, "Spell Thief", spellThiefHtml, RogueArcaneTrickster.title, spellThiefAttackInfo));
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = RogueArcaneTrickster.name;
            feature.cardSource = RogueArcaneTrickster.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {
        const spellSelectionInfo = RogueArcaneTrickster.#getSpellSelectionInfo(character);
        const selectedSpells = spellSelectionInfo.map(i => i.spell.value);
        for (const spell of selectedSpells) {
            spells.push(spell);
        }
        spells.push("mage-hand");
    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        const level = Number(character.classes.find(c => c.value == "rogue").level);
        if (level < 3) {
            return null;
        }
        const isMultiClassSpellCaster = character.isMultiClassSpellCaster();
        let maxSpellLevel = 1;
        if (isMultiClassSpellCaster) {
            maxSpellLevel = character.getMultiClassMaxSpellLevel();
        }
        else {
            maxSpellLevel = RogueArcaneTrickster.#getMaxSpellLevel(level);
        }
        const spellSelectionInfo = RogueArcaneTrickster.#getSpellSelectionInfo(character);
        let selectedSpells = spellSelectionInfo.map(i => i.spell.value);
        selectedSpells = allSpells.filter(s => selectedSpells.includes(s.name));
        const spellLevels = [];
        for (let i = 1; i <= maxSpellLevel; i++) {
            let spellLevelSlots = 0;
            if (isMultiClassSpellCaster) {
                spellLevelSlots = character.getMulticlassSpellSlotsForSpellLevel(i);
            }
            else {
                spellLevelSlots = RogueArcaneTrickster.#getSlotsForSpellLevel(level, i);
            }
            const levelSpells = selectedSpells.filter(s => s.level == i).map(s => ({ title: s.title, alwaysPrepared: true }));
            spellLevels.push({
                level: i,
                slots: spellLevelSlots,
                spells: levelSpells
            });
        }
        return {
            title: `${RogueArcaneTrickster.title} spells`,
            prepareSpells: false,
            spellLevels: spellLevels
        };
    }

    static #getCantripCount(level) {
        switch (level) {
            case 3:
                return 2;
            case 10:
                return 1;
        }
        return 0;
    }

    static #getSpellCount(level) {
        if (level == 3) {
            return 3;
        }
        if (level == 4 || level == 7 || level == 8 || level == 10 || level == 11
            || level == 13 || level == 14 || level == 16 || level == 19 || level == 20) {
            return 1;
        }
        return 0;
    }

    static #getSpellSelection(character, level, classIndex, cantripCount, spellCount, canReplace) {
        let selectionName = null;
        let alertMessage = null;
        const spellSelectionInfo = RogueArcaneTrickster.#getSpellSelectionInfo(character);

        let cantrips = null;
        if (cantripCount > 0) {
            cantrips = RogueArcaneTrickster.#getSelection(
                character.selections, `${RogueArcaneTrickster.name}-level-${level}-cantrips`, "Cantrips", cantripCount, [{ name: "spells" }]);
        }
        let spells = null;
        if (spellCount > 0) {
            selectionName = `${RogueArcaneTrickster.name}-level-${level}-spells`;
            alertMessage = RogueArcaneTrickster.#getReplacedSpellAlertMessage(character, selectionName, spellSelectionInfo);
            spells = RogueArcaneTrickster.#getSelection(
                character.selections, selectionName, "Spells", spellCount, [{ name: "spells" }], alertMessage ? true : false, alertMessage);
        }
        let replacedSpell = null;
        if (canReplace && level > 3) {
            selectionName = `${RogueArcaneTrickster.name}-level-${level}-replaced-spell`;
            alertMessage = RogueArcaneTrickster.#getReplacedSpellAlertMessage(character, selectionName, spellSelectionInfo);
            replacedSpell = RogueArcaneTrickster.#getSelection(
                character.selections, selectionName, "Replaced spell", 1, [{ name: "spells" }], alertMessage ? true : false, alertMessage, true);
        }
        let replacementSpell = null;
        if (canReplace && level > 3) {
            let hasReplacedSelection = false;
            let replacedSelections = character.selections.find(s => s.name == `${RogueArcaneTrickster.name}-level-${level}-replaced-spell`)?.values ?? [];
            if (replacedSelections.length == 1 && replacedSelections[0].value) {
                hasReplacedSelection = true;
            }
            selectionName = `${RogueArcaneTrickster.name}-level-${level}-replacement-spell`;
            if (hasReplacedSelection) {
                alertMessage = RogueArcaneTrickster.#getReplacedSpellAlertMessage(character, selectionName, spellSelectionInfo);
            }
            else {
                alertMessage = "Locked: Replaced spell selection required";
            }
            replacementSpell = RogueArcaneTrickster.#getSelection(
                character.selections, selectionName, "Replacement spell", 1, [{ name: "spells" }], alertMessage ? true : false, alertMessage, true);
        }
        return {
            name: `${RogueArcaneTrickster.name}-level-${level}-spell-selections`,
            title: `Level ${level} spells`,
            spellSelection: true,
            classIndex: classIndex,
            className: "rogue",
            subClassName: RogueArcaneTrickster.name,
            defaultSummaryDisplay: "Choose spells...",
            cantrips: cantrips,
            spells: spells,
            replacedSpell: replacedSpell,
            replacementSpell: replacementSpell
        };
    }

    static #getSpellSelectionInfo(character) {
        const selectionList = []
        for (let i = 1; i <= 20; i++) {
            let selectionName = `${RogueArcaneTrickster.name}-level-${i}-cantrips`;
            let selections = character.selections.find(s => s.name == selectionName)?.values ?? [];
            for (const selection of selections) {
                selectionList.push({ spell: selection, selectionName: selectionName, selectionLevel: i, isCantripSelection: true });
            }
            selectionName = `${RogueArcaneTrickster.name}-level-${i}-spells`
            selections = character.selections.find(s => s.name == selectionName)?.values ?? [];
            for (const selection of selections) {
                selectionList.push({ spell: selection, selectionName: selectionName, selectionLevel: i, isSpellSelection: true });
            }

            selectionName = `${RogueArcaneTrickster.name}-level-${i}-replaced-spell`
            selections = character.selections.find(s => s.name == selectionName)?.values ?? [];
            for (const selection of selections) {
                selectionList.push({ spell: selection, selectionName: selectionName, selectionLevel: i, isReplacedSpellSelection: true });
            }
            selectionName = `${RogueArcaneTrickster.name}-level-${i}-replacement-spell`
            selections = character.selections.find(s => s.name == selectionName)?.values ?? [];
            for (const selection of selections) {
                selectionList.push({ spell: selection, selectionName: selectionName, selectionLevel: i, isReplacementSpellSelection: true });
            }
        }
        return selectionList;
    }

    static #getSelection(selections, name, title, maxSelections, sources, locked, alertMessage, isOptional) {
        const currentSelections = selections.find(s => s.name == name)?.values ?? [];
        const hasSelection = currentSelections.some(v => v.value);
        if (!hasSelection) {
            const optionalLabel = isOptional ? "optional, " : "";
            currentSelections.push({ value: null, text: `${title} (${optionalLabel}choose ${maxSelections}) ...` });
        }
        return {
            name: name,
            title: title,
            maxSelections: maxSelections,
            locked: locked ?? false,
            alertMessage: alertMessage,
            sources: sources ?? [],
            currentSelections: currentSelections
        };
    }

    static #getReplacedSpellAlertMessage(character, selectionName, spellSelectionInfo) {
        let selections = character.selections.find(s => s.name == selectionName)?.values ?? [];
        if (selections.length == 1 && selections[0].value) {
            const spellName = selections[0].value;
            const spellText = selections[0].text;
            const spellReplacement = RogueArcaneTrickster.#getReplacementSpell(character, spellName, spellSelectionInfo);
            if (spellReplacement?.value) {
                return `Locked: ${spellText} has been replaced by ${spellReplacement.text}.`;
            }
        }
        return null;
    }

    static #getReplacementSpell(character, spellName, spellSelectionInfo) {
        const replacedSpell = spellSelectionInfo.find(i => i.isReplacedSpellSelection && i.spell?.value == spellName);
        if (replacedSpell) {
            return spellSelectionInfo
                .find(i => i.isReplacementSpellSelection && i.selectionLevel == replacedSpell.selectionLevel)?.spell;
        }
        return null;
    }

    static #getMaxSpellLevel(level) {
        const slot = RogueArcaneTrickster.spellSlots.find(ss => ss.level == level);
        if (slot) {
            return Math.max(...slot.spellLevels.map(sl => Number(sl.spellLevel)));
        }
        return 1;
    }

    static #spellSlots;
    static get spellSlots() {
        if (!RogueArcaneTrickster.#spellSlots) {
            const spellSlots = [];
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(1, []));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(2, []));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(3, [2]));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(4, [3]));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(5, [3]));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(6, [3]));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(7, [4, 2]));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(8, [4, 2]));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(9, [4, 2]));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(10, [4, 3]));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(11, [4, 3]));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(12, [4, 3]));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(13, [4, 3, 2]));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(14, [4, 3, 2]));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(15, [4, 3, 2]));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(16, [4, 3, 3]));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(17, [4, 3, 3]));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(18, [4, 3, 3]));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(19, [4, 3, 3, 1]));
            spellSlots.push(RogueArcaneTrickster.#addSpellLevel(20, [4, 3, 3, 1]));
            RogueArcaneTrickster.#spellSlots = spellSlots;
        }
        return RogueArcaneTrickster.#spellSlots;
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

    static #getSpellSelectionOptions(character, level, selectionName, sources, cantripCount, spellCount, maxSpellLevel) {
        let spells = [...sources.find(s => s.name == "spells").options];
        spells = spells.filter(s => s.classes.includes("wizard"));
        const selectionSource = selectionName.replace(`${RogueArcaneTrickster.name}-level-${level}-`, "");
        const spellSelectionInfo = RogueArcaneTrickster.#getSpellSelectionInfo(character);
        if (selectionSource == "cantrips") {
            spells = spells.filter(s => Number(s.level) == 0);
        }
        else {
            spells = spells.filter(s => Number(s.level) >= 1 && Number(s.level) <= Number(maxSpellLevel));
            let allSchoolReplacement = false;
            if (selectionSource == "replacement-spell") {
                const replacedSelectionName = selectionName.replace("replacement-spell", "replaced-spell");
                const replacedSpell = spellSelectionInfo.find(i => i.selectionName == replacedSelectionName)?.spell?.value;
                const replacedSpellSelectionName = spellSelectionInfo
                    .find(i => i.spell.value == replacedSpell && !i.selectionName.endsWith("-replaced-spell"))?.selectionName;
                const allSchoolSelectionNames = [
                    `${RogueArcaneTrickster.name}-level-8-spells`,
                    `${RogueArcaneTrickster.name}-level-14-spells`,
                    `${RogueArcaneTrickster.name}-level-20-spells`
                ];
                if (allSchoolSelectionNames.includes(replacedSpellSelectionName)) {
                    allSchoolReplacement = true;
                }
            }
            if (![8, 14, 20].includes(level) && !allSchoolReplacement) {
                spells = spells.filter(s => ["enchantment", "illusion"].includes(s.school));
            }
        }
        if (selectionSource == "replaced-spell") {
            const spellsSelectedAtLowerLevels = spellSelectionInfo
                .filter(i => i.selectionLevel < level && !i.isCantripSelection && !i.isReplacedSpellSelection)
                .map(i => i.spell);
            spells = spells.filter(s => spellsSelectedAtLowerLevels.some(ssatl => ssatl.value == s.name));
        }
        const currentSelections = spellSelectionInfo.filter(i => i.selectionName == selectionName).map(i => i.spell);
        let options = [];
        for (const spell of spells) {
            const isSelected = currentSelections.some(cs => cs.value == spell.name);
            let disabledReason = null
            const replacementSpell = RogueArcaneTrickster.#getReplacementSpell(character, spell.name, spellSelectionInfo);
            if (replacementSpell) {
                disabledReason = `Disabled: ${spell.title} has been replaced by ${replacementSpell.text}.`
            }
            if (!disabledReason && selectionSource != "replaced-spell") {
                const isSelectedElsewhere = RogueArcaneTrickster.#isSpellSelectedElsewhere(
                    character, spell.name, selectionName, spellSelectionInfo);
                if (isSelectedElsewhere) {
                    disabledReason = `Disabled: ${spell.title} selected elsewhere.`
                }
            }
            let spellLevelLabel = `Level ${spell.level}`;
            if (spell.level == 0) {
                spellLevelLabel = "Cantrip";
            }
            options.push({
                value: spell.name,
                text: spell.title,
                noteText: `${spellLevelLabel} (${spell.source.title})`,
                sortField: `level-${spell.level}-${spell.title}`,
                hasDetail: true,
                isSelected: isSelected,
                isDisabled: disabledReason ? true : false,
                disabledReason: disabledReason,
                source: spell.source.name
            });
        }
        options = RogueArcaneTrickster.#sortOptions(options, "sortField");
        let choiceLabel = "Spells ...";
        if (selectionName.endsWith("-cantrips")) {
            choiceLabel = "Cantrips ...";
            choiceLabel = `Cantrips (choose ${cantripCount}) ...`;
        }
        if (selectionName.endsWith("-spells")) {
            choiceLabel = "Spells ...";
            choiceLabel = `Spells (choose ${spellCount}) ...`;
        }
        if (selectionName.endsWith("-replaced-spell")) {
            choiceLabel = "Replaced spell (optional, choose 1) ...";
        }
        if (selectionName.endsWith("-replacement-spell")) {
            choiceLabel = "Replacement spell (optional, choose 1) ...";;
        }
        options.unshift({ value: null, text: choiceLabel, hideCheckbox: true });
        return options;
    }

    static #isSpellSelectedElsewhere(character, spellName, selectionName, spellSelectionInfo,) {
        if (spellName == "mage-hand") {
            return true;
        }
        return spellSelectionInfo.some(
            i => i.spell?.value == spellName && !i.isReplacedSpellSelection && i.selectionName != selectionName);
    }

    static #sortOptions(array, sortField) {
        function sortByProperty(item1, item2) {
            if (item1[sortField] < item2[sortField]) {
                return -1;
            }
            if (item1[sortField] > item2[sortField]) {
                return 1;
            }
            return 0;
        }
        array.sort(sortByProperty);
        return array;
    }

    static #getSlotsForSpellLevel(level, spellLevel) {
        const slot = RogueArcaneTrickster.spellSlots.find(ss => ss.level == level);
        if (slot) {
            return slot.spellLevels.find(sl => sl.spellLevel == spellLevel)?.slots ?? 0;
        }
        return 0;
    }
}
