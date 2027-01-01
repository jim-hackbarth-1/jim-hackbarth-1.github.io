
export class Warlock {

    static get name() {
        return "warlock";
    }

    static get title() {
        return "Warlock";
    }

    static get htmlPath() {
        return "dnd-5e-core/classes/warlock.html";
    }

    static get hitDieSize() {
        return 8;
    }

    static get startingEquipment() {
        return `
            <ul>
                <li>(a) a light crossbow and 20 bolts or (b) any simple weapon</li>
                <li>(a) a component pouch or (b) an arcane focus</li>
                <li>(a) a scholar’s pack or (b) a dungeoneer’s pack</li>
                <li>Leather armor, any simple weapon, and two daggers</li>
            </ul>
        `;
    }

    static get startingGold() {
        return "4d4 x 10 gp";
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
        return "Otherworldly Patron";
    }

    static get subClassLevel() {
        return 1;
    }

    static get abilityScoreImprovementLevels() {
        return [4, 8, 12, 16, 19];
    }

    static getSelections(character, classIndex) {
        let selections = [];
        const level = Number(character.classes.find(c => c.value == Warlock.name).level);
        if (Number(classIndex) == 0) {
            selections.push(character.getSelection(
                character.selections, `${Warlock.name}-skill-proficiencies`, "Skill Proficiencies", 2, [{ name: "skills" }]));
        }
        if (level >= 3) {
            selections.push(Warlock.#getPactSelection(character));
        }
        const pact = Warlock.#getPact(character);
        if (pact?.name == "pact-of-the-tome") {
            selections.push(character.getSelection(
                character.selections, `${Warlock.name}-pact-of-the-tome-cantrips`, "Pact of the Tome - Cantrips", 3, [{ name: "spells" }]));
        }

        const eldritchInvocationSelectionInfo = Warlock.#getEldritchInvocationSelectionInfo(character);
        const eldritchInvocationLevels = [2, 5, 7, 9, 12, 15, 18];
        for (let i = 2; i <= 20; i++) {
            if (level >= i) {
                if (eldritchInvocationLevels.includes(i)) {
                    const currentSelections = eldritchInvocationSelectionInfo
                        .filter(x => x.selectedLevel == i && !x.isReplacement)
                        .map(x => ({ value: x.value, text: x.text }));
                    const maxSelections = (i == 2) ? 2 : 1;
                    if (currentSelections.length == 0) {
                        currentSelections.push({ value: null, text: `Eldritch Invocation - Level ${i} (choose ${maxSelections}) ...` });
                    }
                    let lockedByReplacement = false;
                    if (i >= 3 && currentSelections.length > 0 && currentSelections[0].value) {
                        const currentSelection = currentSelections[0].value;
                        lockedByReplacement = eldritchInvocationSelectionInfo.some(
                            x => x.value == currentSelection && x.replacedLevel);
                    }
                    selections.push({
                        name: `${Warlock.name}-eldritch-invocation-level-${i}`,
                        title: `Eldritch Invocation - Level ${i}`,
                        maxSelections: maxSelections,
                        locked: lockedByReplacement,
                        alertMessage: lockedByReplacement ? "Disabled: Selection has been replaced" : null,
                        sources: [],
                        currentSelections: currentSelections,
                        hasDependentSelections: true
                    });
                }
                if (i >= 3) {
                    const currentReplacedSelections = eldritchInvocationSelectionInfo
                        .filter(x => x.replacedLevel == i)
                        .map(x => ({ value: x.value, text: x.text }));
                    if (currentReplacedSelections.length == 0) {
                        currentReplacedSelections.push(
                            { value: null, text: `Eldritch Invocation Replaced - Level ${i} (optional, choose 1) ...` });
                    }
                    const currentReplacementSelections = eldritchInvocationSelectionInfo
                        .filter(x => x.selectedLevel == i && x.isReplacement)
                        .map(x => ({ value: x.value, text: x.text }));
                    if (currentReplacementSelections.length == 0) {
                        currentReplacementSelections.push(
                            { value: null, text: `Eldritch Invocation Replacement - Level ${i} (optional, choose 1) ...` });
                    }
                    const replacedLocked = currentReplacementSelections.length > 0 && currentReplacementSelections[0].value;
                    const replacementLocked = currentReplacedSelections.length == 0 || !currentReplacedSelections[0].value;
                    selections.push({
                        name: `${Warlock.name}-eldritch-invocation-replaced-level-${i}`,
                        title: `Eldritch Invocation Replaced - Level ${i} (optional)`,
                        maxSelections: 1,
                        locked: replacedLocked,
                        alertMessage: replacedLocked ? "Locked: Replacement selected" : null,
                        sources: [],
                        currentSelections: currentReplacedSelections
                    });
                    selections.push({
                        name: `${Warlock.name}-eldritch-invocation-replacement-level-${i}`,
                        title: `Eldritch Invocation Replacement - Level ${i} (optional)`,
                        maxSelections: 1,
                        locked: replacementLocked,
                        alertMessage: replacementLocked ? "Locked: Replaced selection required" : null,
                        sources: [],
                        currentSelections: currentReplacementSelections,
                        hasDependentSelections: true
                    });
                }
            }
        }

        const bookOfAncientSecrets = eldritchInvocationSelectionInfo.find(
            i => i.value == "book-of-ancient-secrets" && !i.replacedLevel);
        if (bookOfAncientSecrets) {
            selections.push(character.getSelection(
                character.selections, `${Warlock.name}-book-of-ancient-secrets-rituals`, "Book of Ancient Secrets - Rituals", 2, [{ name: "spells" }]));
        }

        for (let i = 1; i <= 20; i++) {
            if (level >= i) {
                const cantripCount = Warlock.#getCantripCount(i);
                const spellCount = Warlock.#getSpellCount(i);
                selections.push(character.getSpellSelection(i, classIndex, cantripCount, spellCount, true));
            }
        }

        if (level >= 11) {
            selections.push(character.getSelection(
                character.selections, `${Warlock.name}-mystic-arcanum-level-11`, "Mystic Arcanum - Level 11", 1, [{ name: "spells" }]));
        }
        if (level >= 13) {
            selections.push(character.getSelection(
                character.selections, `${Warlock.name}-mystic-arcanum-level-13`, "Mystic Arcanum - Level 13", 1, [{ name: "spells" }]));
        }
        if (level >= 15) {
            selections.push(character.getSelection(
                character.selections, `${Warlock.name}-mystic-arcanum-level-15`, "Mystic Arcanum - Level 15", 1, [{ name: "spells" }]));
        }
        if (level >= 17) {
            selections.push(character.getSelection(
                character.selections, `${Warlock.name}-mystic-arcanum-level-17`, "Mystic Arcanum - Level 17", 1, [{ name: "spells" }]));
        }
        

        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        if (selectionName == `${Warlock.name}-skill-proficiencies`) {
            return Warlock.#getSkillSelectionOptions(character, sources);
        }
        if (selectionName == `${Warlock.name}-pact`) {
            return Warlock.#getPactSelectionOptions(character);
        }
        if (selectionName == `${Warlock.name}-pact-of-the-tome-cantrips`) {
            let tomeCantrips = [...sources.find(s => s.name == "spells").options];
            tomeCantrips = tomeCantrips.filter(s => Number(s.level) == 0);
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            return character.getSelectionOptions(
                tomeCantrips, selectedValues, [], "Pact of the Tome - Cantrips (choose 3) ...", true);
        }
        if (selectionName == `${Warlock.name}-book-of-ancient-secrets-rituals`) {
            let rituals = [...sources.find(s => s.name == "spells").options];
            rituals = rituals.filter(s => Number(s.level) == 1 && s.isRitual);
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            return character.getSelectionOptions(
                rituals, selectedValues, [], "Book of Ancient Secrets - Rituals (choose 2) ...", true);
        }

        const eldritchInvocations = [...Warlock.#eldritchInvocations];
        const eldritchInvocationSelectionInfo = Warlock.#getEldritchInvocationSelectionInfo(character);
        for (let i = 2; i <= 20; i++) {
            if (selectionName == `${Warlock.name}-eldritch-invocation-level-${i}`) {
                return Warlock.#getEldritchInvocationOptions(character, eldritchInvocations, eldritchInvocationSelectionInfo, i);
            }
            if (selectionName == `${Warlock.name}-eldritch-invocation-replaced-level-${i}`) {
                return Warlock.#getReplacedEldritchInvocationOptions(eldritchInvocations, eldritchInvocationSelectionInfo, i);
            }
            if (selectionName == `${Warlock.name}-eldritch-invocation-replacement-level-${i}`) {
                return Warlock.#getReplacementEldritchInvocationOptions(character, eldritchInvocations, eldritchInvocationSelectionInfo, i);
            }
        }

        for (let i = 1; i <= 20; i++) {
            let selectionNames = [
                `${Warlock.name}-level-${i}-cantrips`,
                `${Warlock.name}-level-${i}-spells`,
                `${Warlock.name}-level-${i}-replaced-spell`,
                `${Warlock.name}-level-${i}-replacement-spell`
            ]
            if (selectionNames.includes(selectionName)) {
                const cantripCount = Warlock.#getCantripCount(i);
                const spellCount = Warlock.#getSpellCount(i);
                const maxSpellLevel = Warlock.#getMaxSpellLevel(i);
                return character.getSpellSelectionOptions(
                    i, classIndex, selectionName, sources, cantripCount, spellCount, maxSpellLevel);
            }
        }

        let mysticArcanum = [];
        if (selectionName == `${Warlock.name}-mystic-arcanum-level-11`) {
            mysticArcanum = [...sources.find(s => s.name == "spells").options];
            mysticArcanum = mysticArcanum.filter(s => Number(s.level) == 6 && s.classes.includes(Warlock.name));
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            return character.getSelectionOptions(
                mysticArcanum, selectedValues, [], "Mystic Arcanum - Level 11 (choose 1) ...", true);
        }
        if (selectionName == `${Warlock.name}-mystic-arcanum-level-13`) {
            mysticArcanum = [...sources.find(s => s.name == "spells").options];
            mysticArcanum = mysticArcanum.filter(s => Number(s.level) == 7 && s.classes.includes(Warlock.name));
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            return character.getSelectionOptions(
                mysticArcanum, selectedValues, [], "Mystic Arcanum - Level 13 (choose 1) ...", true);
        }
        if (selectionName == `${Warlock.name}-mystic-arcanum-level-15`) {
            mysticArcanum = [...sources.find(s => s.name == "spells").options];
            mysticArcanum = mysticArcanum.filter(s => Number(s.level) == 8 && s.classes.includes(Warlock.name));
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            return character.getSelectionOptions(
                mysticArcanum, selectedValues, [], "Mystic Arcanum - Level 15 (choose 1) ...", true);
        }
        if (selectionName == `${Warlock.name}-mystic-arcanum-level-17`) {
            mysticArcanum = [...sources.find(s => s.name == "spells").options];
            mysticArcanum = mysticArcanum.filter(s => Number(s.level) == 9 && s.classes.includes(Warlock.name));
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            return character.getSelectionOptions(
                mysticArcanum, selectedValues, [], "Mystic Arcanum - Level 17 (choose 1) ...", true);
        }

        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const modifiers = [];
        const level = Number(character.classes.find(c => c.value == Warlock.name).level);
        for (let i = level + 1; i <= 20; i++) {
            character.removeSelection(`${Warlock.name}-level-${i}-cantrips`);
            character.removeSelection(`${Warlock.name}-level-${i}-spells`);
            character.removeSelection(`${Warlock.name}-level-${i}-replaced-spell`);
            character.removeSelection(`${Warlock.name}-level-${i}-replacement-spell`);
            character.removeSelection(`${Warlock.name}-eldritch-invocation-level-${i}`);
            character.removeSelection(`${Warlock.name}-eldritch-invocation-replaced-level-${i}`);
            character.removeSelection(`${Warlock.name}-eldritch-invocation-replaced-level-${i}`);
            character.removeSelection(`${Warlock.name}-mystic-arcanum-level-${i}`);
        }
        if (level < 3) {
            character.removeSelection(`${Warlock.name}-pact`);
        }
        const pact = Warlock.#getPact(character);
        if (pact?.name != "pact-of-the-tome") {
            character.removeSelection(`${Warlock.name}-pact-of-the-tome-cantrips`);
        }
        const eldritchInvocationSelectionInfo = Warlock.#getEldritchInvocationSelectionInfo(character);
        const bookOfAncientSecrets = eldritchInvocationSelectionInfo.find(
            i => i.value == "book-of-ancient-secrets" && !i.replacedLevel);
        if (!bookOfAncientSecrets) {
            character.removeSelection(`${Warlock.name}-book-of-ancient-secrets-rituals`);
        }

        if (level >= 1) {
            modifiers.push({
                name: `${Warlock.name}-spell-casting-class`,
                title: "Spell casting class",
                value: `${Warlock.name}:charisma`,
                target: "spell-casting-class"
            });
            modifiers.push({
                name: `${Warlock.name}-armor-proficiency-light-armor`,
                title: "Armor proficiency",
                value: "light-armor",
                target: "armor-proficiency"
            });
            modifiers.push({
                name: `${Warlock.name}-weapon-type-proficiency-simple-melee`,
                title: "Weapon proficiency",
                value: "simple-melee",
                target: "weapon-proficiency"
            });
            modifiers.push({
                name: `${Warlock.name}-weapon-type-proficiency-simple-ranged`,
                title: "Weapon proficiency",
                value: "simple-ranged",
                target: "weapon-proficiency"
            });
        }

        if (Number(classIndex) == 0) {
            modifiers.push({
                name: `${Warlock.name}-saving-throw-proficiency-wisdom`,
                title: "Saving throw proficiency: Wisdom",
                value: "wisdom",
                target: "saving-throw-proficiency"
            });
            modifiers.push({
                name: `${Warlock.name}-saving-throw-proficiency-charisma`,
                title: "Saving throw proficiency: Charisma",
                value: "charisma",
                target: "saving-throw-proficiency"
            });
        }

        const skillProficiencies = character.selections.find(
            s => s.name == `${Warlock.name}-skill-proficiencies`)?.values ?? [];
        for (const skillProficiency of skillProficiencies) {
            if (skillProficiency.value) {
                modifiers.push({
                    name: `${Warlock.name}-skill-proficiency-${skillProficiency.value}`,
                    title: "Skill proficiency",
                    value: skillProficiency.value,
                    target: "skill-proficiency"
                });
            }
        }

        const beguilingInfluence = eldritchInvocationSelectionInfo.find(
            i => i.value == "beguiling-influence" && !i.replacedLevel);
        if (beguilingInfluence) {
            modifiers.push({
                name: `${Warlock.name}-skill-proficiency-deception`,
                title: "Skill proficiency",
                value: "deception",
                target: "skill-proficiency"
            });
            modifiers.push({
                name: `${Warlock.name}-skill-proficiency-persuasion`,
                title: "Skill proficiency",
                value: "persuasion",
                target: "skill-proficiency"
            });
        }

        const agonizingBlast = eldritchInvocationSelectionInfo.find(
            i => i.value == "agonizing-blast" && !i.replacedLevel);
        if (agonizingBlast) {
            const charismaModifier = Number(character.getAbilityScoreModifier("charisma"));
            modifiers.push({
                name: `agonizing-blast-damage-modifier`,
                target: "damage",
                value: charismaModifier,
                title: "Agonizing Blast",
                conditions: [
                    {
                        name: "spell-name",
                        values: ["eldritch-blast"]
                    }
                ]
            });
        }

        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}`;
                modifier.sourcePropertyValue = Warlock.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];

        // Eldritch Invocations
        const characterLevel = Number(character.classes.find(c => c.value == Warlock.name).level);
        const charismaModifier = Number(character.getAbilityScoreModifier("charisma"));
        let replacement = "";
        const selections = Warlock.#getEldritchInvocationSelectionInfo(character).filter(s => !s.replacedLevel);
        for (const selection of selections) {
            const eldritchInvocation = Warlock.#eldritchInvocations.find(ei => ei.name == selection.value);
            let content = eldritchInvocation.content;
            if (eldritchInvocation.name == "agonizing-blast") {
                replacement = `add ${charismaModifier}`;
                if (charismaModifier == 0) {
                    replacement = "add 0 (Charisma modifier)";
                }
                if (charismaModifier < 0) {
                    replacement = `subtract ${Math.abs(charismaModifier)}`;
                }
                content = content.replace("add your Charisma modifier", replacement);
            }
            if (eldritchInvocation.name == "lifedrinker") {
                const modifier = (charismaModifier < 1) ? 1 : charismaModifier;
                replacement = `an extra ${modifier} necrotic damage`;
                content = content.replace("extra necrotic damage equal to your Charisma modifier (minimum 1)", replacement);
            }
            const card = character.getFeatureCard(
                `${Warlock.name}-eldtritch-invocation-${eldritchInvocation.name}`, `Eldritch Invocation: ${eldritchInvocation.title}`, content);
            if (eldritchInvocation.useInfo) {
                card.useInfo = { reset: eldritchInvocation.useInfo, uses: 1 };
            }
            tempFeatures.push(card);
        }

        // Pact
        const pact = Warlock.#getPact(character);
        if (pact?.name) {
            tempFeatures.push(character.getFeatureCard(`${Warlock.name}-pact-${pact.name}`, pact.title, pact.content));
        }

        // Mystic Arcanum
        if (characterLevel >= 11) {
            const mysticArcanumHtml = `
                <p>
                    Your patron has bestowed upon you a magical secret called an arcanum. Choose one 6th-level spell from the warlock spell list as this arcanum.
                </p>
                <p>
                    You can cast your arcanum spell once without expending a spell slot. You must finish a long rest before you can do so again.
                </p>
                <p>
                    At higher levels, you gain more warlock spells of your choice that can be cast in this way: one 7th-level spell at 13th level, one 8th-level spell at 15th level, and one 9th-level spell at 17th level. You regain all uses of your Mystic Arcanum when you finish a long rest.
                </p>
            `;
            const mysticArcanum = character.getFeatureCard(`${Warlock.name}-mystic-arcanum`, "Mystic Arcanum", mysticArcanumHtml);
            mysticArcanum.useInfo = { reset: "long-rest", uses: 1 };
            tempFeatures.push(mysticArcanum);
        }

        // Eldritch Master
        if (characterLevel >= 20) {
            const eldritchMasterHtml = `
                <p>
                    You can draw on your inner reserve of mystical power while entreating your patron to regain expended spell slots. You can spend 1 minute entreating your patron for aid to regain all your expended spell slots from your Pact Magic feature. Once you regain spell slots with this feature, you must finish a long rest before you can do so again.
                </p>
            `;
            const eldritchMaster = character.getFeatureCard(`${Warlock.name}-eldritch-master`, "Eldritch Master", eldritchMasterHtml);
            eldritchMaster.useInfo = { reset: "long-rest", uses: 1 };
            tempFeatures.push(eldritchMaster);
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}`;
            feature.sourcePropertyValue = Warlock.name;
            feature.cardSource = Warlock.title;
            features.push(feature);
        }

    }

    static applySpells(spells, character, classIndex) {
        const spellSelectionInfo = character.getSpellSelectionInfo(Warlock.name);
        const replacedSpells = spellSelectionInfo.filter(i => i.isReplacedSpellSelection).map(i => i.spell.value);
        const selectedSpells = spellSelectionInfo
            .filter(i => !i.isReplacedSpellSelection && !replacedSpells.includes(i.spell.value))
            .map(i => i.spell.value);
        for (const spell of selectedSpells) {
            spells.push(spell);
        }

        const pact = Warlock.#getPact(character);
        if (pact?.name == "pact-of-the-chain") {
            spells.push("find-familiar");
        }

        const eldritchInvocations = Warlock.#getEldritchInvocationSelectionInfo(character).filter(s => !s.replacedLevel);
        if (eldritchInvocations.some(ei => ei.value == "armor-of-shadows")) {
            spells.push("mage-armor");
        }
        if (eldritchInvocations.some(ei => ei.value == "ascendant-step")) {
            spells.push("levitate");
        }
        if (eldritchInvocations.some(ei => ei.value == "beast-speech")) {
            spells.push("speak-with-animals");
        }
        if (eldritchInvocations.some(ei => ei.value == "bewitching-whispers")) {
            spells.push("compulsion");
        }
        if (eldritchInvocations.some(ei => ei.value == "chains-of-carceri")) {
            spells.push("hold-monster");
        }
        if (eldritchInvocations.some(ei => ei.value == "dreadful-word")) {
            spells.push("confusion");
        }
        if (eldritchInvocations.some(ei => ei.value == "eldritch-sight")) {
            spells.push("detect-magic");
        }
        if (eldritchInvocations.some(ei => ei.value == "fiendish-vigor")) {
            spells.push("false-life");
        }
        if (eldritchInvocations.some(ei => ei.value == "mask-of-many-faces")) {
            spells.push("disguise-self");
        }
        if (eldritchInvocations.some(ei => ei.value == "master-of-myriad-forms")) {
            spells.push("alter-self");
        }
        if (eldritchInvocations.some(ei => ei.value == "minions-of-chaos")) {
            spells.push("conjure-elemental");
        }
        if (eldritchInvocations.some(ei => ei.value == "mire-the-mind")) {
            spells.push("slow");
        }
        if (eldritchInvocations.some(ei => ei.value == "misty-visions")) {
            spells.push("silent-image");
        }
        if (eldritchInvocations.some(ei => ei.value == "otherworldly-leap")) {
            spells.push("jump");
        }
        if (eldritchInvocations.some(ei => ei.value == "sculptor-of-flesh")) {
            spells.push("polymorph");
        }
        if (eldritchInvocations.some(ei => ei.value == "sign-of-ill-omen")) {
            spells.push("bestow-curse");
        }
        if (eldritchInvocations.some(ei => ei.value == "thief-of-five-fates")) {
            spells.push("bane");
        }
        if (eldritchInvocations.some(ei => ei.value == "visions-of-distant-realms")) {
            spells.push("arcane-eye");
        }
        if (eldritchInvocations.some(ei => ei.value == "whispers-of-the-grave")) {
            spells.push("speak-with-dead");
        }

        const tomeCantrips = Warlock.#getSelection(character, `${Warlock.name}-pact-of-the-tome-cantrips`);
        for (const cantrip of tomeCantrips) {
            if (cantrip?.value) {
                spells.push(cantrip?.value);
            }
        }
        const rituals = Warlock.#getSelection(character, `${Warlock.name}-book-of-ancient-secrets-rituals`);
        for (const ritual of rituals) {
            if (ritual?.value) {
                spells.push(ritual?.value);
            }
        }

        const mysticArcanumLevels = [11, 13, 15, 17];
        for (const mysticArcanumLevel of mysticArcanumLevels) {
            const selections = Warlock.#getSelection(character, `${Warlock.name}-mystic-arcanum-level-${mysticArcanumLevel}`);
            for (const selection of selections) {
                if (selection?.value) {
                    spells.push(selection?.value);
                }
            }
        }

    }

    static getSpellCastingInfo(character, allSpells) {
        const level = Number(character.classes.find(c => c.value == Warlock.name).level);
        if (!level) {
            return null;
        }
        const isMultiClassSpellCaster = character.isMultiClassSpellCaster();
        let maxSpellLevel = 1;
        if (isMultiClassSpellCaster) {
            maxSpellLevel = character.getMultiClassMaxSpellLevel();
        }
        else {
            maxSpellLevel = Warlock.#getMaxSpellLevel(level);
        }
        const spellSelectionInfo = character.getSpellSelectionInfo(Warlock.name);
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
                spellLevelSlots = Warlock.#getSlotsForSpellLevel(level, i);
            }
            const levelSpells = selectedSpells.filter(s => s.level == i).map(s => ({ title: s.title, alwaysPrepared: true }));
            spellLevels.push({
                level: i,
                slots: spellLevelSlots,
                spells: levelSpells
            });
        }
        return {
            title: `${Warlock.title} spells`,
            prepareSpells: false,
            spellLevels: spellLevels
        };
    }

    static #getSkillSelectionOptions(character, sources) {
        let skills = [...sources.find(s => s.name == "skills").options];
        const warlockSkills = ["arcana", "deception", "history", "intimidation", "investigation", "nature", "religion"];
        skills = skills.filter(s => warlockSkills.includes(s.name));
        for (const skill of skills) {
            skill.data = skill.ability;
        }
        const selectedValues = character.selections.find(s => s.name == `${Warlock.name}-skill-proficiencies`)?.values ?? [];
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

    static #getPactSelection(character) {
        const selectionName = `${Warlock.name}-pact`;
        const currentSelections = character.selections.find(s => s.name == selectionName)?.values ?? [];
        if (currentSelections.length == 0) {
            currentSelections.push({
                value: null,
                text: "Pact (choose 1) ..."
            });
        }
        return {
            name: selectionName,
            title: "Pact",
            maxSelections: 1,
            currentSelections: currentSelections,
            hasDependentSelections: true
        };
    }

    static #getPactSelectionOptions(character) {
        const pacts = [...Warlock.#pacts];
        for (const pact of pacts) {
            pact.html = Warlock.#getPactHtml(pact.title, pact.content);
        }
        const selectedValues = character.selections.find(s => s.name == `${Warlock.name}-pact`)?.values ?? [];
        return character.getSelectionOptions(pacts, selectedValues, [], `Pact (choose 1) ...`, true);
    }

    static #getPactHtml(title, content) {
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

    static #getPact(character) {
        let pact = null;
        const values = character.selections.find(s => s.name == `${Warlock.name}-pact`)?.values ?? [];
        if (values.length > 0 && values[0].value) {
            pact = Warlock.#pacts.find(p => p.name == values[0].value);
        }
        return pact;
    }

    static #pacts = [
        {
            name: "pact-of-the-blade",
            title: "Pact of the Blade",
            content: `
                <p>
                    You can use your action to create a pact weapon in your empty hand. You can choose the form that this melee weapon takes each time you create it (see the Weapons section for weapon options). You are proficient with it while you wield it. This weapon counts as magical for the purpose of overcoming resistance and immunity to nonmagical attacks and damage.
                </p>
                <p>
                    Your pact weapon disappears if it is more than 5 feet away from you for 1 minute or more. It also disappears if you use this feature again, if you dismiss the weapon (no action required), or if you die.
                </p>
                <p>
                    You can transform one magic weapon into your pact weapon by performing a special ritual while you hold the weapon. You perform the ritual over the course of 1 hour, which can be done during a short rest. You can then dismiss the weapon, shunting it into an extradimensional space, and it appears whenever you create your pact weapon thereafter. You can’t affect an artifact or a sentient weapon in this way. The weapon ceases being your pact weapon if you die, if you perform the 1-hour ritual on a different weapon, or if you use a 1-hour ritual to break your bond to it. The weapon appears at your feet if it is in the extradimensional space when the bond breaks.
                </p>
            `
        },
        {
            name: "pact-of-the-chain",
            title: "Pact of the Chain",
            content: `
                <p>
                    You learn the find familiar spell and can cast it as a ritual. The spell doesn’t count against your number of spells known.
                </p>
                <p>
                    When you cast the spell, you can choose one of the normal forms for your familiar or one of the following special forms: imp, pseudodragon, quasit, or sprite.
                </p>
                <p>
                    Additionally, when you take the Attack action, you can forgo one of your own attacks to allow your familiar to make one attack with its reaction.
                </p>
            `
        },
        {
            name: "pact-of-the-tome",
            title: "Pact of the Tome",
            content: `
                <p>
                    Your patron gives you a grimoire called a Book of Shadows. When you gain this feature, choose three cantrips from any class’s spell list (the three needn’t be from the same list). While the book is on your person, you can cast those cantrips at will. They don’t count against your number of cantrips known. If they don’t appear on the warlock spell list, they are nonetheless warlock spells for you.
                </p>
                <p>
                    If you lose your Book of Shadows, you can perform a 1-hour ceremony to receive a replacement from your patron. This ceremony can be performed during a short or long rest, and it destroys the previous book. The book turns to ash when you die.
                </p>
            `
        }
    ];

    static #getEldritchInvocationSelectionInfo(character) {
        const items = [];
        const eldritchInvocationLevels = [2, 5, 7, 9, 12, 15, 18];
        for (let i = 2; i <= 20; i++) {
            let selectionName = "";
            let selections = [];
            if (eldritchInvocationLevels.includes(i)) {  
                selectionName = `${Warlock.name}-eldritch-invocation-level-${i}`;
                selections = Warlock.#getSelection(character, selectionName);
                for (const selection of selections) {
                    items.push({
                        value: selection.value,
                        text: selection.text,
                        selectedLevel: i
                    });
                }
            }
            if (i >= 3) {
                selectionName = `${Warlock.name}-eldritch-invocation-replacement-level-${i}`;
                selections = Warlock.#getSelection(character, selectionName);
                for (const selection of selections) {
                    items.push({
                        value: selection.value,
                        text: selection.text,
                        selectedLevel: i,
                        isReplacement: true
                    });
                }
                selectionName = `${Warlock.name}-eldritch-invocation-replaced-level-${i}`;
                selections = Warlock.#getSelection(character, selectionName);
                for (const selection of selections) {
                    const item = items.find(x => x.value == selection.value);
                    item.replacedLevel = i;
                }
            }
        }
        return items;
    }

    static #getSelection(character, selectionName) {
        const values = [];
        const selections = character.selections.find(s => s.name == selectionName)?.values ?? [];
        for (const selection of selections) {
            if (selection.value) {
                values.push(selection);
            }
        }
        return values;
    }

    static #getEldritchInvocationOptions(character, eldritchInvocations, selectionInfo, level) {
        const options = [];
        const currentSelections = selectionInfo
            .filter(i => i.selectedLevel == level && !i.isReplacement)
            .map(i => ({ value: i.value, text: i.text }));
        for (const eldritchInvocation of eldritchInvocations) {
            let isSelected = currentSelections.some(s => s.value == eldritchInvocation.name);
            let isDisabled = false;
            let disabledReason = null;

            // is selected elsewhere
            const isSelectedElsewhere = selectionInfo
                .some(i => i.value == eldritchInvocation.name && (i.selectedLevel != level || i.isReplacement));
            if (isSelectedElsewhere) {
                isDisabled = true;
                disabledReason = "Disabled: Selected at other level or as replacement";
            }

            // is replaced
            const isReplaced = selectionInfo.some(i => i.value == eldritchInvocation.name && i.replacedLevel);
            if (isReplaced) {
                isDisabled = true;
                disabledReason = "Disabled: Selection has been replaced";
            }

            // min level prerequisite
            if (eldritchInvocation.minLevel && eldritchInvocation.minLevel > level) {
                isDisabled = true;
                disabledReason = `Disabled: Prerequisite: level ${eldritchInvocation.minLevel}`;
            }

            // pact prerequisite
            const pact = Warlock.#getPact(character);
            if (eldritchInvocation.pact?.name && eldritchInvocation.pact.name != pact?.name) {
                isDisabled = true;
                disabledReason = `Disabled: ${eldritchInvocation.pact.title} required`;
            }

            options.push({
                value: eldritchInvocation.name,
                text: eldritchInvocation.title,
                hasDetail: true,
                isSelected: isSelected,
                isDisabled: isDisabled,
                disabledReason: disabledReason,
                html: Warlock.#getEldritchInvocationHtml(eldritchInvocation.title, eldritchInvocation.content)
            });
        }
        let text = `Eldritch Invocation - Level ${level} (choose 1) ...`;
        if (level == 2) {
            text = `Eldritch Invocation - Level ${level} (choose 2) ...`;
        }
        options.unshift({ value: null, text: text, hideCheckbox: true });
        return options;
    }

    static #getReplacedEldritchInvocationOptions(eldritchInvocations, selectionInfo, level) {
        const options = [];
        for (const eldritchInvocation of eldritchInvocations) {
            const selection = selectionInfo.find(i => i.value == eldritchInvocation.name);
            if (selection && selection.selectedLevel < level) {
                const isSelected = selection.replacedLevel == level;
                let isDisabled = false;
                let disabledReason = null;
                if (selection.replacedLevel && selection.replacedLevel != level) {
                    isDisabled = true;
                    disabledReason = "Disabled: Replaced at other level"
                }
                options.push({
                    value: eldritchInvocation.name,
                    text: eldritchInvocation.title,
                    hasDetail: true,
                    isSelected: isSelected,
                    isDisabled: isDisabled,
                    disabledReason: disabledReason,
                    html: Warlock.#getEldritchInvocationHtml(eldritchInvocation.title, eldritchInvocation.content)
                });
            }
        }
        options.unshift(
            { value: null, text: `Eldritch Invocation Replaced - Level ${level} (optional, choose 1) ...`, hideCheckbox: true });
        return options;
    }

    static #getReplacementEldritchInvocationOptions(character, eldritchInvocations, selectionInfo, level) {
        const options = [];
        const currentSelections = selectionInfo
            .filter(i => i.selectedLevel == level && i.isReplacement)
            .map(i => ({ value: i.value, text: i.text }));
        for (const eldritchInvocation of eldritchInvocations) {
            let isSelected = currentSelections.some(s => s.value == eldritchInvocation.name);
            let isDisabled = false;
            let disabledReason = null;

            // is selected elsewhere
            const isSelectedElsewhere = selectionInfo
                .some(i => i.value == eldritchInvocation.name && (i.selectedLevel != level || !i.isReplacement));
            if (isSelectedElsewhere) {
                isDisabled = true;
                disabledReason = "Disabled: Selected at other level";
            }

            // is replaced
            const isReplaced = selectionInfo.some(i => i.value == eldritchInvocation.name && i.replacedLevel);
            if (isReplaced) {
                isDisabled = true;
                disabledReason = "Disabled: Selection has been replaced";
            }

            // min level prerequisite
            if (eldritchInvocation.minLevel && eldritchInvocation.minLevel > level) {
                isDisabled = true;
                disabledReason = `Disabled: Prerequisite: level ${eldritchInvocation.minLevel}`;
            }

            // pact prerequisite
            const pact = Warlock.#getPact(character);
            if (eldritchInvocation.pact?.name && eldritchInvocation.pact.name != pact?.name) {
                isDisabled = true;
                disabledReason = `Disabled: ${eldritchInvocation.pact.title} required`;
            }

            options.push({
                value: eldritchInvocation.name,
                text: eldritchInvocation.title,
                hasDetail: true,
                isSelected: isSelected,
                isDisabled: isDisabled,
                disabledReason: disabledReason,
                html: Warlock.#getEldritchInvocationHtml(eldritchInvocation.title, eldritchInvocation.content)
            });
        }
        options.unshift(
            { value: null, text: `Channeling Art Replacement - Level ${level} (optional, choose 1) ...`, hideCheckbox: true });
        return options;
    }

    static #getEldritchInvocationHtml(title, content) {
        return `
            <div class="dnd-5e-content">
                <link rel="stylesheet" type="text/css" href="./domain/sources/dnd-5e-core/dnd-5e-core.css">
                <h3>${title}</h3>
                <hr/>
                <div class="content">
                    ${content}
                </div>
            </div>
        `;
    }

    static #eldritchInvocations = [
        {
            name: "agonizing-blast",
            title: "Agonizing Blast",
            content: `
                <p>
                    When you cast eldritch blast, add your Charisma modifier to the damage it deals on a hit.
                </p>
            `
        },
        {
            name: "armor-of-shadows",
            title: "Armor of Shadows",
            content: `
                <p>
                    You can cast mage armor on yourself at will, without expending a spell slot or material components.
                </p>
            `
        },
        {
            name: "ascendant-step",
            title: "Ascendant Step",
            minLevel: 9,
            content: `
                <p>
                    You can cast levitate on yourself at will, without expending a spell slot or material components.
                </p>
            `
        },
        {
            name: "beast-speech",
            title: "Beast Speech",
            content: `
                <p>
                    You can cast speak with animals at will, without expending a spell slot.
                </p>
            `
        },
        {
            name: "beguiling-influence",
            title: "Beguiling Influence",
            content: `
                <p>
                    You gain proficiency in the Deception and Persuasion skills.
                </p>
            `
        },
        {
            name: "bewitching-whispers",
            title: "Bewitching Whispers",
            minLevel: 7,
            useInfo: "long-rest",
            content: `
                <p>
                    You can cast compulsion once using a warlock spell slot. You can’t do so again until you finish a long rest.
                </p>
            `
        },
        {
            name: "book-of-ancient-secrets",
            title: "Book of Ancient Secrets",
            pact: Warlock.#pacts.find(p => p.name == "pact-of-the-tome"),
            content: `
                <p>
                    You can now inscribe magical rituals in your Book of Shadows. Choose two 1st-level spells that have the ritual tag from any class’s spell list (the two needn’t be from the same list). The spells appear in the book and don’t count against the number of spells you know. With your Book of Shadows in hand, you can cast the chosen spells as rituals. You can’t cast the spells except as rituals, unless you’ve learned them by some other means. You can also cast a warlock spell you know as a ritual if it has the ritual tag.
                </p>
                <p>
                    On your adventures, you can add other ritual spells to your Book of Shadows. When you find such a spell, you can add it to the book if the spell’s level is equal to or less than half your warlock level (rounded up) and if you can spare the time to transcribe the spell. For each level of the spell, the transcription process takes 2 hours and costs 50 gp for the rare inks needed to inscribe it.
                </p>
            `
        },
        {
            name: "chains-of-carceri",
            title: "Chains of Carceri",
            minLevel: 15,
            pact: Warlock.#pacts.find(p => p.name == "pact-of-the-chain"),
            content: `
                <p>
                    You can cast hold monster at will — targeting a celestial, fiend, or elemental — without expending a spell slot or material components. You must finish a long rest before you can use this invocation on the same creature again.
                </p>
            `
        },
        {
            name: "devils-sight",
            title: "Devil’s Sight",
            content: `
                <p>
                    You can see normally in darkness, both magical and nonmagical, to a distance of 120 feet.
                </p>
            `
        },
        {
            name: "dreadful-word",
            title: "Dreadful Word",
            minLevel: 7,
            useInfo: "long-rest",
            content: `
                <p>
                    You can cast confusion once using a warlock spell slot. You can’t do so again until you finish a long rest.
                </p>
            `
        },
        {
            name: "eldritch-sight",
            title: "Eldritch Sight",
            content: `
                <p>
                    You can cast detect magic at will, without expending a spell slot.
                </p>
            `
        },
        {
            name: "eldritch-spear",
            title: "Eldritch Spear",
            content: `
                <p>
                    When you cast eldritch blast, its range is 300 feet.
                </p>
            `
        },
        {
            name: "eyes-of-the-rune-keeper",
            title: "Eyes of the Rune Keeper",
            content: `
                <p>
                    You can read all writing.
                </p>
            `
        },
        {
            name: "fiendish-vigor",
            title: "Fiendish Vigor",
            content: `
                <p>
                    You can cast false life on yourself at will as a 1st-level spell, without expending a spell slot or material components.
                </p>
            `
        },
        {
            name: "gaze-of-two-minds",
            title: "Gaze of Two Minds",
            content: `
                <p>
                    You can use your action to touch a willing humanoid and perceive through its senses until the end of your next turn. As long as the creature is on the same plane of existence as you, you can use your action on subsequent turns to maintain this connection, extending the duration until the end of your next turn. While perceiving through the other creature’s senses, you benefit from any special senses possessed by that creature, and you are blinded and deafened to your own surroundings.
                </p>
            `
        },
        {
            name: "lifedrinker",
            title: "Lifedrinker",
            minLevel: 12,
            pact: Warlock.#pacts.find(p => p.name == "pact-of-the-blade"),
            content: `
                <p>
                    When you hit a creature with your pact weapon, the creature takes extra necrotic damage equal to your Charisma modifier (minimum 1).
                </p>
            `
        },
        {
            name: "mask-of-many-faces",
            title: "Mask of Many Faces",
            content: `
                <p>
                    You can cast disguise self at will, without expending a spell slot.
                </p>
            `
        },
        {
            name: "master-of-myriad-forms",
            title: "Master of Myriad Forms",
            minLevel: 15,
            content: `
                <p>
                    You can cast alter self at will, without expending a spell slot.
                </p>
            `
        },
        {
            name: "minions-of-chaos",
            title: "Minions of Chaos",
            minLevel: 9,
            useInfo: "long-rest",
            content: `
                <p>
                    You can cast conjure elemental once using a warlock spell slot. You can’t do so again until you finish a long rest.
                </p>
            `
        },
        {
            name: "mire-the-mind",
            title: "Mire the Mind",
            minLevel: 5,
            useInfo: "long-rest",
            content: `
                <p>
                    You can cast slow once using a warlock spell slot. You can’t do so again until you finish a long rest.
                </p>
            `
        },
        {
            name: "misty-visions",
            title: "Misty Visions",
            content: `
                <p>
                    You can cast silent image at will, without expending a spell slot or material components.
                </p>
            `
        },
        {
            name: "one-with-shadows",
            title: "One with Shadows",
            minLevel: 5,
            content: `
                <p>
                    When you are in an area of dim light or darkness, you can use your action to become invisible until you move or take an action or a reaction.
                </p>
            `
        },
        {
            name: "otherworldly-leap",
            title: "Otherworldly Leap",
            minLevel: 9,
            content: `
                <p>
                    You can cast jump on yourself at will, without expending a spell slot or material components.
                </p>
            `
        },
        {
            name: "repelling-blast",
            title: "Repelling Blast",
            content: `
                <p>
                    When you hit a creature with eldritch blast, you can push the creature up to 10 feet away from you in a straight line.
                </p>
            `
        },
        {
            name: "sculptor-of-flesh",
            title: "Sculptor of Flesh",
            minLevel: 7,
            useInfo: "long-rest",
            content: `
                <p>
                    You can cast polymorph once using a warlock spell slot. You can’t do so again until you finish a long rest.
                </p>
            `
        },
        {
            name: "sign-of-ill-omen",
            title: "Sign of Ill Omen",
            minLevel: 5,
            useInfo: "long-rest",
            content: `
                <p>
                    You can cast bestow curse once using a warlock spell slot. You can’t do so again until you finish a long rest.
                </p>
            `
        },
        {
            name: "thief-of-five-fates",
            title: "Thief of Five Fates",
            useInfo: "long-rest",
            content: `
                <p>
                    You can cast bane once using a warlock spell slot. You can’t do so again until you finish a long rest.
                </p>
            `
        },
        {
            name: "thirsting-blade",
            title: "Thirsting Blade",
            minLevel: 5,
            pact: Warlock.#pacts.find(p => p.name == "pact-of-the-blade"),
            content: `
                <p>
                    You can attack with your pact weapon twice, instead of once, whenever you take the Attack action on your turn.
                </p>
            `
        },
        {
            name: "visions-of-distant-realms",
            title: "Visions of Distant Realms",
            minLevel: 15,
            content: `
                <p>
                    You can cast arcane eye at will, without expending a spell slot.
                </p>
            `
        },
        {
            name: "voice-of-the-chain-master",
            title: "Voice of the Chain Master",
            pact: Warlock.#pacts.find(p => p.name == "pact-of-the-chain"),
            content: `
                <p>
                    You can communicate telepathically with your familiar and perceive through your familiar’s senses as long as you are on the same plane of existence. Additionally, while perceiving through your familiar’s senses, you can also speak through your familiar in your own voice, even if your familiar is normally incapable of speech.
                </p>
            `
        },
        {
            name: "whispers-of-the-grave",
            title: "Whispers of the Grave",
            minLevel: 9,
            content: `
                <p>
                    You can cast speak with dead at will, without expending a spell slot.
                </p>
            `
        },
        {
            name: "witch-sight",
            title: "Witch Sight",
            minLevel: 15,
            content: `
                <p>
                    You can see the true form of any shapechanger or creature concealed by illusion or transmutation magic while the creature is within 30 feet of you and within line of sight.
                </p>
            `
        }
    ];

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
            case 10:
                return 0;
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
        const slot = Warlock.spellSlots.find(ss => ss.level == level);
        if (slot) {
            return Math.max(...slot.spellLevels.map(sl => Number(sl.spellLevel)));
        }
        return 1;
    }

    static #spellSlots;
    static get spellSlots() {
        if (!Warlock.#spellSlots) {
            const spellSlots = [];
            spellSlots.push(Warlock.#addSpellLevel(1, [1]));
            spellSlots.push(Warlock.#addSpellLevel(2, [2]));
            spellSlots.push(Warlock.#addSpellLevel(3, [0, 2]));
            spellSlots.push(Warlock.#addSpellLevel(4, [0, 2]));
            spellSlots.push(Warlock.#addSpellLevel(5, [0, 0, 2]));
            spellSlots.push(Warlock.#addSpellLevel(6, [0, 0, 2]));
            spellSlots.push(Warlock.#addSpellLevel(7, [0, 0, 0, 2]));
            spellSlots.push(Warlock.#addSpellLevel(8, [0, 0, 0, 2]));
            spellSlots.push(Warlock.#addSpellLevel(9, [0, 0, 0, 0, 2]));
            spellSlots.push(Warlock.#addSpellLevel(10, [0, 0, 0, 0, 2]));
            spellSlots.push(Warlock.#addSpellLevel(11, [0, 0, 0, 0, 3]));
            spellSlots.push(Warlock.#addSpellLevel(12, [0, 0, 0, 0, 3]));
            spellSlots.push(Warlock.#addSpellLevel(13, [0, 0, 0, 0, 3]));
            spellSlots.push(Warlock.#addSpellLevel(14, [0, 0, 0, 0, 3]));
            spellSlots.push(Warlock.#addSpellLevel(15, [0, 0, 0, 0, 3]));
            spellSlots.push(Warlock.#addSpellLevel(16, [0, 0, 0, 0, 3]));
            spellSlots.push(Warlock.#addSpellLevel(17, [0, 0, 0, 0, 4]));
            spellSlots.push(Warlock.#addSpellLevel(18, [0, 0, 0, 0, 4]));
            spellSlots.push(Warlock.#addSpellLevel(19, [0, 0, 0, 0, 4]));
            spellSlots.push(Warlock.#addSpellLevel(20, [0, 0, 0, 0, 4]));
            Warlock.#spellSlots = spellSlots;
        }
        return Warlock.#spellSlots;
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
        const slot = Warlock.spellSlots.find(ss => ss.level == level);
        if (slot) {
            return slot.spellLevels.find(sl => sl.spellLevel == spellLevel)?.slots ?? 0;
        }
        return 0;
    }
}
