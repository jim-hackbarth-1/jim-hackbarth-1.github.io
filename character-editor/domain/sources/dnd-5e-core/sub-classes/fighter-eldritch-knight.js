
export class FighterEldritchKnight {

    static get name() {
        return "fighter-eldritch-knight";
    }

    static get title() {
        return "Eldritch Knight";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/fighter-eldritch-knight.html";
    }

    static get className() {
        return "fighter";
    }

    static getSelections(character, classIndex) {
        let selections = [];
        const level = Number(character.classes.find(c => c.value == "fighter").level);
        if (level >= 3) {
            const selection = character.getSelection(
                character.selections,
                `${FighterEldritchKnight.name}-level-3-spell-any-school`,
                "Level 3 spell - any school",
                1,
                [{ name: "spells" }]);
            const spellSelectionInfo = FighterEldritchKnight.#getSpellSelectionInfo(character);
            const replacedAlertMessage = FighterEldritchKnight.#getReplacedSpellAlertMessage(
                character, `${FighterEldritchKnight.name}-level-3-spell-any-school`, spellSelectionInfo);
            if (replacedAlertMessage) {
                selection.alertMessage = replacedAlertMessage;
                selection.locked = true;
            }
            selections.push(selection);
        }
        for (let i = 3; i <= 20; i++) {
            if (level >= i) {
                const cantripCount = FighterEldritchKnight.#getCantripCount(i);
                const spellCount = FighterEldritchKnight.#getSpellCount(i);
                const canReplace = (i == 3) ? false : true;
                selections.push(FighterEldritchKnight.#getSpellSelection(character, i, classIndex, cantripCount, spellCount, canReplace));
            }
        }
        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        if (selectionName == `${FighterEldritchKnight.name}-level-3-spell-any-school`) {
            let spells = [...sources.find(s => s.name == "spells").options];
            const maxSpellLevel = FighterEldritchKnight.#getMaxSpellLevel(3);
            spells = spells.filter(s => s.classes.includes("wizard") && Number(s.level) > 0 && Number(s.level) <= maxSpellLevel);
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            return character.getSelectionOptions(
                spells, selectedValues, [], "Level 3 spell - any school (choose 1) ...", true);
        }
        for (let i = 3; i <= 20; i++) {
            let selectionNames = [
                `${FighterEldritchKnight.name}-level-${i}-cantrips`,
                `${FighterEldritchKnight.name}-level-${i}-spells`,
                `${FighterEldritchKnight.name}-level-${i}-replaced-spell`,
                `${FighterEldritchKnight.name}-level-${i}-replacement-spell`
            ]
            if (selectionNames.includes(selectionName)) {
                let cantripCount = FighterEldritchKnight.#getCantripCount(i);
                let spellCount = FighterEldritchKnight.#getSpellCount(i);
                const maxSpellLevel = FighterEldritchKnight.#getMaxSpellLevel(i);
                return FighterEldritchKnight.#getSpellSelectionOptions(
                    character, i, selectionName, sources, cantripCount, spellCount, maxSpellLevel);
            }
        }
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const modifiers = [];
        const level = Number(character.classes.find(c => c.value == "fighter").level);
        if (level < 3) {
            character.removeSelection(`${FighterEldritchKnight.name}-level-3-spell-any-school`);
        }
        for (let i = level + 1; i <= 20; i++) {
            character.removeSelection(`${FighterEldritchKnight.name}-level-${i}-cantrips`);
            character.removeSelection(`${FighterEldritchKnight.name}-level-${i}-spells`);
            character.removeSelection(`${FighterEldritchKnight.name}-level-${i}-replaced-spell`);
            character.removeSelection(`${FighterEldritchKnight.name}-level-${i}-replacement-spell`);
        }
        if (level >= 3) {
            modifiers.push({
                name: `${FighterEldritchKnight.name}-spell-casting-class`,
                title: "Spell casting class",
                value: `wizard:intelligence`,
                target: "spell-casting-class"
            });
            modifiers.push({
                name: `${FighterEldritchKnight.name}-multiclass-spellcaster-level`,
                title: "Multiclass spell caster level",
                value: Math.floor(level / 3),
                target: "multiclass-spellcaster-level"
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}`;
                modifier.sourcePropertyValue = FighterEldritchKnight.name;
                character.addModifier(modifier);
            }
        }        
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "fighter").level);

        // Weapon Bond
        if (level >= 3) {
            const weaponBondHtml = `
                <p>
                    You learn a ritual that creates a magical bond between yourself and one weapon. You perform the ritual over the course of 1 hour, which can be done during a short rest. The weapon must be within your reach throughout the ritual, at the conclusion of which you touch the weapon and forge the bond.
                </p>
                <p>
                    Once you have bonded a weapon to yourself, you can't be disarmed of that weapon unless you are incapacitated. If it is on the same plane of existence, you can summon that weapon as a bonus action on your turn, causing it to teleport instantly to your hand.
                </p>
                <p>
                    You can have up to two bonded weapons, but can summon only one at a time with your bonus action. If you attempt to bond with a third weapon, you must break the bond with one of the other two.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${FighterEldritchKnight.name}-weapon-bond`, "Weapon Bond", weaponBondHtml));
        }

        // War Magic
        if (level >= 7) {
            const warMagicHtml = `
                <p>
                    When you use your action to cast a cantrip, you can make one weapon attack as a bonus action.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${FighterEldritchKnight.name}-war-magic`, "War Magic", warMagicHtml));
        }

        // Eldritch Strike
        if (level >= 10) {
            const eldritchStrikeHtml = `
                <p>
                    You learn how to make your weapon strikes undercut a creature's resistance to your spells. When you hit a creature with a weapon attack, that creature has disadvantage on the next saving throw it makes against a spell you cast before the end of your next turn.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${FighterEldritchKnight.name}-eldritch-strike`, "Eldritch Strike", eldritchStrikeHtml));
        }

        // Arcane Charge
        if (level >= 15) {
            const arcaneChargeHtml = `
                <p>
                    You gain the ability to teleport up to 30 feet to an unoccupied space you can see when you use your Action Surge. You can teleport before or after the additional action.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${FighterEldritchKnight.name}-arcane-charge`, "Arcane Charge", arcaneChargeHtml));
        }

        // Improved War Magic
        if (level >= 18) {
            const improvedWarMagicHtml = `
                <p>
                    When you use your action to cast a spell, you can make one weapon attack as a bonus action.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${FighterEldritchKnight.name}-improved-war-magic`, "Improved War Magic", improvedWarMagicHtml));
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = FighterEldritchKnight.name;
            feature.cardSource = FighterEldritchKnight.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {
        const spellSelectionInfo = FighterEldritchKnight.#getSpellSelectionInfo(character);
        const selectedSpells = spellSelectionInfo.map(i => i.spell.value);
        for (const spell of selectedSpells) {
            spells.push(spell);
        }
    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        const level = Number(character.classes.find(c => c.value == "fighter").level);
        if (level < 3) {
            return null;
        }
        const isMultiClassSpellCaster = character.isMultiClassSpellCaster();
        let maxSpellLevel = 1;
        if (isMultiClassSpellCaster) {
            maxSpellLevel = character.getMultiClassMaxSpellLevel();
        }
        else {
            maxSpellLevel = FighterEldritchKnight.#getMaxSpellLevel(level);
        }
        const spellSelectionInfo = FighterEldritchKnight.#getSpellSelectionInfo(character);
        let selectedSpells = spellSelectionInfo.map(i => i.spell.value);
        selectedSpells = allSpells.filter(s => selectedSpells.includes(s.name));
        const spellLevels = [];
        for (let i = 1; i <= maxSpellLevel; i++) {
            let spellLevelSlots = 0;
            if (isMultiClassSpellCaster) {
                spellLevelSlots = character.getMulticlassSpellSlotsForSpellLevel(i);
            }
            else {
                spellLevelSlots = FighterEldritchKnight.#getSlotsForSpellLevel(level, i);
            }
            const levelSpells = selectedSpells.filter(s => s.level == i).map(s => ({ title: s.title, alwaysPrepared: true }));
            spellLevels.push({
                level: i,
                slots: spellLevelSlots,
                spells: levelSpells
            });
        }
        return {
            title: `${FighterEldritchKnight.title} spells`,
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
            return 2;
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
        const spellSelectionInfo = FighterEldritchKnight.#getSpellSelectionInfo(character);

        let cantrips = null;
        if (cantripCount > 0) {
            cantrips = FighterEldritchKnight.#getSelection(
                character.selections, `${FighterEldritchKnight.name}-level-${level}-cantrips`, "Cantrips", cantripCount, [{ name: "spells" }]);
        }
        let spells = null;
        if (spellCount > 0) {
            selectionName = `${FighterEldritchKnight.name}-level-${level}-spells`;
            alertMessage = FighterEldritchKnight.#getReplacedSpellAlertMessage(character, selectionName, spellSelectionInfo);
            spells = FighterEldritchKnight.#getSelection(
                character.selections, selectionName, "Spells", spellCount, [{ name: "spells" }], alertMessage ? true : false, alertMessage);
        }
        let replacedSpell = null;
        if (canReplace && level > 3) {
            selectionName = `${FighterEldritchKnight.name}-level-${level}-replaced-spell`;
            alertMessage = FighterEldritchKnight.#getReplacedSpellAlertMessage(character, selectionName, spellSelectionInfo);
            replacedSpell = FighterEldritchKnight.#getSelection(
                character.selections, selectionName, "Replaced spell", 1, [{ name: "spells" }], alertMessage ? true : false, alertMessage, true);
        }
        let replacementSpell = null;
        if (canReplace && level > 3) {
            let hasReplacedSelection = false;
            let replacedSelections = character.selections.find(s => s.name == `${FighterEldritchKnight.name}-level-${level}-replaced-spell`)?.values ?? [];
            if (replacedSelections.length == 1 && replacedSelections[0].value) {
                hasReplacedSelection = true;
            }
            selectionName = `${FighterEldritchKnight.name}-level-${level}-replacement-spell`;
            if (hasReplacedSelection) {
                alertMessage = FighterEldritchKnight.#getReplacedSpellAlertMessage(character, selectionName, spellSelectionInfo);
            }
            else {
                alertMessage = "Locked: Replaced spell selection required";
            }
            replacementSpell = FighterEldritchKnight.#getSelection(
                character.selections, selectionName, "Replacement spell", 1, [{ name: "spells" }], alertMessage ? true : false, alertMessage, true);
        }
        return {
            name: `${FighterEldritchKnight.name}-level-${level}-spell-selections`,
            title: `Level ${level} spells`,
            spellSelection: true,
            classIndex: classIndex,
            className: "fighter",
            subClassName: FighterEldritchKnight.name,
            defaultSummaryDisplay: "Choose spells...",
            cantrips: cantrips,
            spells: spells,
            replacedSpell: replacedSpell,
            replacementSpell: replacementSpell
        };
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
            const spellReplacement = FighterEldritchKnight.#getReplacementSpell(character, spellName, spellSelectionInfo);
            if (spellReplacement?.value) {
                return `Locked: ${spellText} has been replaced by ${spellReplacement.text}.`;
            }
        }
        return null;
    }

    static #getSpellSelectionOptions(character, level, selectionName, sources, cantripCount, spellCount, maxSpellLevel) {
        let spells = [...sources.find(s => s.name == "spells").options];
        spells = spells.filter(s => s.classes.includes("wizard"));
        const selectionSource = selectionName.replace(`${FighterEldritchKnight.name}-level-${level}-`, "");
        const spellSelectionInfo = FighterEldritchKnight.#getSpellSelectionInfo(character);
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
                    `${FighterEldritchKnight.name}-level-3-spell-any-school`,
                    `${FighterEldritchKnight.name}-level-8-spells`,
                    `${FighterEldritchKnight.name}-level-14-spells`,
                    `${FighterEldritchKnight.name}-level-20-spells`
                ];
                if (allSchoolSelectionNames.includes(replacedSpellSelectionName)) {
                    allSchoolReplacement = true;
                }
            }
            if (![8, 14, 20].includes(level) && !allSchoolReplacement) {
                spells = spells.filter(s => ["abjuration", "evocation"].includes(s.school));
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
            const replacementSpell = FighterEldritchKnight.#getReplacementSpell(character, spell.name, spellSelectionInfo);
            if (replacementSpell) {
                disabledReason = `Disabled: ${spell.title} has been replaced by ${replacementSpell.text}.`
            }
            if (!disabledReason && selectionSource != "replaced-spell") {
                const isSelectedElsewhere = FighterEldritchKnight.#isSpellSelectedElsewhere(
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
        options = FighterEldritchKnight.#sortOptions(options, "sortField");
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

    static #getSpellSelectionInfo(character) {
        const selectionList = []
        for (let i = 1; i <= 20; i++) {
            let selectionName = `${FighterEldritchKnight.name}-level-${i}-cantrips`;
            let selections = character.selections.find(s => s.name == selectionName)?.values ?? [];
            for (const selection of selections) {
                selectionList.push({ spell: selection, selectionName: selectionName, selectionLevel: i, isCantripSelection: true });
            }
            selectionName = `${FighterEldritchKnight.name}-level-${i}-spells`
            selections = character.selections.find(s => s.name == selectionName)?.values ?? [];
            for (const selection of selections) {
                selectionList.push({ spell: selection, selectionName: selectionName, selectionLevel: i, isSpellSelection: true });
            }

            selectionName = `${FighterEldritchKnight.name}-level-3-spell-any-school`;
            selections = character.selections.find(s => s.name == selectionName)?.values ?? [];
            for (const selection of selections) {
                selectionList.push({ spell: selection, selectionName: selectionName, selectionLevel: i, isSpellSelection: true });
            }

            selectionName = `${FighterEldritchKnight.name}-level-${i}-replaced-spell`
            selections = character.selections.find(s => s.name == selectionName)?.values ?? [];
            for (const selection of selections) {
                selectionList.push({ spell: selection, selectionName: selectionName, selectionLevel: i, isReplacedSpellSelection: true });
            }
            selectionName = `${FighterEldritchKnight.name}-level-${i}-replacement-spell`
            selections = character.selections.find(s => s.name == selectionName)?.values ?? [];
            for (const selection of selections) {
                selectionList.push({ spell: selection, selectionName: selectionName, selectionLevel: i, isReplacementSpellSelection: true });
            }
        }
        return selectionList;
    }

    static #getReplacementSpell(character, spellName, spellSelectionInfo) {
        const replacedSpell = spellSelectionInfo.find(i => i.isReplacedSpellSelection && i.spell?.value == spellName);
        if (replacedSpell) {
            return spellSelectionInfo
                .find(i => i.isReplacementSpellSelection && i.selectionLevel == replacedSpell.selectionLevel)?.spell;
        }
        return null;
    }

    static #isSpellSelectedElsewhere(character, spellName, selectionName, spellSelectionInfo,) {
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

    static #getMaxSpellLevel(level) {
        const slot = FighterEldritchKnight.spellSlots.find(ss => ss.level == level);
        if (slot) {
            return Math.max(...slot.spellLevels.map(sl => Number(sl.spellLevel)));
        }
        return 1;
    }

    static #spellSlots;
    static get spellSlots() {
        if (!FighterEldritchKnight.#spellSlots) {
            const spellSlots = [];
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(1, []));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(2, []));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(3, [2]));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(4, [3]));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(5, [3]));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(6, [3]));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(7, [4, 2]));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(8, [4, 2]));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(9, [4, 2]));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(10, [4, 3]));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(11, [4, 3]));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(12, [4, 3]));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(13, [4, 3, 2]));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(14, [4, 3, 2]));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(15, [4, 3, 2]));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(16, [4, 3, 3]));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(17, [4, 3, 3]));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(18, [4, 3, 3]));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(19, [4, 3, 3, 1]));
            spellSlots.push(FighterEldritchKnight.#addSpellLevel(20, [4, 3, 3, 1]));
            FighterEldritchKnight.#spellSlots = spellSlots;
        }
        return FighterEldritchKnight.#spellSlots;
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
        const slot = FighterEldritchKnight.spellSlots.find(ss => ss.level == level);
        if (slot) {
            return slot.spellLevels.find(sl => sl.spellLevel == spellLevel)?.slots ?? 0;
        }
        return 0;
    }
}
