
export class FighterWarder {

    static get name() {
        return "fighter-warder";
    }

    static get title() {
        return "Warder";
    }

    static get htmlPath() {
        return "lands-of-aedun/sub-classes/fighter-warder.html";
    }

    static get className() {
        return "fighter";
    }

    static getSelections(character, classIndex) {
        let selections = [];
        const level = Number(character.classes.find(c => c.value == "fighter").level);
        const wardLevels = [3, 7, 10, 15, 18];
        for (const wardLevel of wardLevels) {
            if (level >= wardLevel) {
                const title = `Ward creature type - level ${wardLevel}`;
                selections.push(character.getSelection(
                    character.selections, `${FighterWarder.name}-level-${wardLevel}-ward-creature-type`, title, 1));
            }
        }
        for (let i = 1; i <= 20; i++) {
            if (level >= i) {
                const spellCount = FighterWarder.#getSpellCount(i);
                if (spellCount > 0) {
                    const spellSelection = character.getSpellSelection(i, classIndex, 0, spellCount, false);
                    spellSelection.subClassName = FighterWarder.name;
                    selections.push(spellSelection);
                }
            }
        }
        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        for (let i = 1; i <= 20; i++) {
            if (selectionName == `${FighterWarder.name}-level-${i}-ward-creature-type`) {
                const wardCreatureTypes = [...FighterWarder.#wardedCreatureTypes];
                const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
                const selectedElsewhere = character.selections.filter(s =>
                    s.name.startsWith(`${FighterWarder.name}-level-`)
                    && s.name.endsWith("-ward-creature-type")
                    && s.name != selectionName) ?? [];
                const selectedElsewhereValues = [];
                for (const item of selectedElsewhere) {
                    if (item.values && item.values.length > 0 && item.values[0].value) {
                        selectedElsewhereValues.push(item.values[0]);
                    }
                }
                console.log(selectedElsewhere);
                let title = `Ward creature type - level ${i} (choose 1) ...`;
                return character.getSelectionOptions(wardCreatureTypes, selectedValues, selectedElsewhereValues, title);
            }   
            if (selectionName == `fighter-level-${i}-spells`) {
                const spellCount = FighterWarder.#getSpellCount(i);
                const maxSpellLevel = FighterWarder.#getMaxSpellLevel(i);
                const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
                const selectedElsewhere = character.selections.filter(s =>
                    s.name.startsWith(`fighter-level-`)
                    && s.name.endsWith("-spells")
                    && s.name != selectionName) ?? [];
                const selectedElsewhereValues = [];
                for (const item of selectedElsewhere) {
                    if (item.values) {
                        for (const value of item.values) {
                            if (value.value) {
                                selectedElsewhereValues.push(value.value);
                            }
                        }
                    }
                }
                let warderSpells = [...FighterWarder.#spells].filter(s => s.level <= maxSpellLevel);
                let spells = [...sources.find(s => s.name == "spells").options];
                spells = spells.filter(s => warderSpells.some(ws => ws.name == s.name));
                const options = [];
                for (const spell of spells) {
                    let spellLevelLabel = `Level ${spell.level}`;
                    const isSelected = selectedValues.some(sv => sv.value == spell.name);
                    const isDisabled = selectedElsewhereValues.some(se => se == spell.name);
                    const disabledReason = isDisabled ? `Disabled: ${spell.title} selected elsewhere.` : null;
                    options.push({
                        value: spell.name,
                        text: spell.title,
                        noteText: `${spellLevelLabel} (${spell.source.title})`,
                        sortField: `level-${spell.level}-${spell.title}`,
                        hasDetail: true,
                        isSelected: isSelected,
                        isDisabled: isDisabled,
                        disabledReason: disabledReason,
                        source: spell.source.name
                    });
                }
                return options;
            }           
        }
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const modifiers = [];
        const level = Number(character.classes.find(c => c.value == "fighter").level);

        for (let i = level + 1; i <= 20; i++) {
            character.removeSelection(`${FighterWarder.name}-level-${i}-ward-creature-type`);
            character.removeSelection(`fighter-level-${i}-spells`);
        }

        if (level >= 3) {
            modifiers.push({
                name: `${FighterWarder.name}-spell-casting-class`,
                title: "Spell casting class",
                value: `${FighterWarder.title}:wisdom`,
                target: "spell-casting-class"
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `subClass-${classIndex}`;
                modifier.sourcePropertyValue = FighterWarder.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "fighter").level);
        let warderTitle = null;
        let warderHtml = null;
        let wardUses = 0;

        const wardSelections = character.selections.filter(s =>
            s.name.startsWith(`${FighterWarder.name}-level-`) && s.name.endsWith("-ward-creature-type")) ?? [];
        const wardedCreatures = [];
        for (const item of wardSelections) {
            if (item.values && item.values.length > 0 && item.values[0].value) {
                wardedCreatures.push(item.values[0].text);
            }
        }
        const wardedCreaturesHtml = `<ul><li>${wardedCreatures.join("</li><li>")}</li></ul>`;

        // Warder initiate
        if (level >= 3) {
            warderTitle = "Warder initiate";
            warderHtml = `
                <p>
                    You know how to cast wards against the following types of creatures:
                    ${wardedCreaturesHtml}                    
                </p>
                <p>
                    As an action, you present a rune of warding and speak a magical command naming the creature type.  This creates a magical boundary that prevents the named kinds of creatures from approaching.  Each creature of the type named in the ward that can see or hear you within 30 feet must make a Wisdom saving throw.  If the creature fails to save, it is warded for 1 minute or until the creature takes melee damage from the warder.  A warded creature cannot approach closer than 30 feet and if it starts its turn closer than 30 feet when warded it must spend its entire turn moving away if possible so that it is at least 30 feet away. The creature may make ranged attacks on subsequent turns.  A warded creature that cannot move 30 feet away is considered incapacitated while warded. You must finish a short or long rest to use this capability again.
                </p>
            `;
            wardUses = 1;
        }

        // Warder acolyte
        if (level >= 7) {
            warderTitle = "Warder acolyte";
            warderHtml = `
                <p>
                    You know how to cast wards against the following types of creatures:
                    ${wardedCreaturesHtml}                    
                </p>
                <p>
                    As an action, you present a rune of warding and speak a magical command naming the creature type.  This creates a magical boundary that prevents the named kinds of creatures from approaching.  Each creature of the type named in the ward that can see or hear you within 30 feet must make a Wisdom saving throw.  If the creature fails to save, it is warded for 1 minute or until the creature takes melee damage from the warder.  A warded creature cannot approach closer than 30 feet and if it starts its turn closer than 30 feet when warded it must spend its entire turn moving away if possible so that it is at least 30 feet away. The creature may make ranged attacks on subsequent turns.  A warded creature that cannot move 30 feet away is considered incapacitated while warded.
                </p>
                <p>
                    If a creature is warded and it has a challenge rating less than or equal to 1, the creature must spend all its turns while warded moving as far away from you as it can and if it can’t move further away it is considered incapacitated while warded.
                </p>
                <p>
                    You can perform a ward twice between rests.
                </p>
            `;
            wardUses = 2;
        }

        // Warder veteran
        if (level >= 10) {
            warderTitle = "Warder veteran";
            warderHtml = `
                <p>
                    You know how to cast wards against the following types of creatures:
                    ${wardedCreaturesHtml}                    
                </p>
                <p>
                    As an action, you present a rune of warding and speak a magical command naming the creature type.  This creates a magical boundary that prevents the named kinds of creatures from approaching.  Each creature of the type named in the ward that can see or hear you within 30 feet must make a Wisdom saving throw.  If the creature fails to save, it is warded for 1 minute or until the creature takes melee damage from the warder.  A warded creature cannot approach closer than 30 feet and if it starts its turn closer than 30 feet when warded it must spend its entire turn moving away if possible so that it is at least 30 feet away. The creature may make ranged attacks on subsequent turns.  A warded creature that cannot move 30 feet away is considered incapacitated while warded.
                </p>
                <p>
                    If a creature is warded and it has a challenge rating less than or equal to 2, the creature must spend all its turns while warded moving as far away from you as it can and if it can’t move further away it is considered incapacitated while warded.
                </p>
                <p>
                    You can perform a ward twice between rests.
                </p>
                <p>
                    Also, you can replace one of your weapon attacks with a cantrip.
                </p>
            `;
            wardUses = 2;
        }

        // Master warder
        if (level >= 15) {
            warderTitle = "Master warder";
            warderHtml = `
                <p>
                    You know how to cast wards against the following types of creatures:
                    ${wardedCreaturesHtml}                    
                </p>
                <p>
                    As an action, you present a rune of warding and speak a magical command naming the creature type.  This creates a magical boundary that prevents the named kinds of creatures from approaching.  Each creature of the type named in the ward that can see or hear you within 30 feet must make a Wisdom saving throw.  If the creature fails to save, it is warded for 1 minute or until the creature takes melee damage from the warder.  A warded creature cannot approach closer than 30 feet and if it starts its turn closer than 30 feet when warded it must spend its entire turn moving away if possible so that it is at least 30 feet away. The creature may make ranged attacks on subsequent turns.  A warded creature that cannot move 30 feet away is considered incapacitated while warded.
                </p>
                <p>
                    If a creature is warded and it has a challenge rating less than or equal to 3, the creature must spend all its turns while warded moving as far away from you as it can and if it can’t move further away it is considered incapacitated while warded.
                </p>
                <p>
                    You can perform a ward twice between rests.
                </p>
                <p>
                    Also, you can replace one of your weapon attacks with a cantrip or spell.
                </p>
            `;
            wardUses = 2;
        }

        // Highmaster warder
        if (level >= 18) {
            warderTitle = "Highmaster warder";
            warderHtml = `
                <p>
                    You know how to cast wards against the following types of creatures:
                    ${wardedCreaturesHtml}                    
                </p>
                <p>
                    As an action, you present a rune of warding and speak a magical command naming the creature type.  This creates a magical boundary that prevents the named kinds of creatures from approaching.  Each creature of the type named in the ward that can see or hear you within 30 feet must make a Wisdom saving throw.  If the creature fails to save, it is warded for 1 minute or until the creature takes melee damage from the warder.  A warded creature cannot approach closer than 30 feet and if it starts its turn closer than 30 feet when warded it must spend its entire turn moving away if possible so that it is at least 30 feet away. The creature may make ranged attacks on subsequent turns.  A warded creature that cannot move 30 feet away is considered incapacitated while warded.
                </p>
                <p>
                    If a creature is warded and it has a challenge rating less than or equal to 4, the creature must spend all its turns while warded moving as far away from you as it can and if it can’t move further away it is considered incapacitated while warded.  Warded creatures of challenge level 2 or lower are instantly destroyed.
                </p>
                <p>
                    You can perform a ward twice between rests.
                </p>
                <p>
                    Also, you can replace one of your weapon attacks with a cantrip or spell.
                </p>
            `;
            wardUses = 2;
        }

        if (warderTitle) {
            const wardAttackInfo = character.getAttackInfo({ target: "dc", attackAbility: "wisdom", saveAbility: "wisdom" });
            const ward = character.getFeatureCard(`${FighterWarder.name}-ward`, warderTitle, warderHtml, FighterWarder.title, wardAttackInfo);
            ward.useInfo = { reset: "short-rest", uses: wardUses };
            tempFeatures.push(ward);
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = FighterWarder.name;
            feature.cardSource = FighterWarder.title;
            features.push(feature);
        }
        
    }

    static applySpells(spells, character, classIndex) {
        const characterClass = character.classes.find(c => c.value == "fighter");
        if (characterClass.level >= 1) {
            spells.push("blade-ward");
            spells.push("mending");
            spells.push("resistance");
            spells.push("spare-the-dying");
        }
        const spellSelectionInfo = character.getSpellSelectionInfo("fighter");
        const selectedSpells = spellSelectionInfo.map(i => i.spell.value);
        for (const spell of selectedSpells) {
            spells.push(spell);
        }
    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        const level = Number(character.classes.find(c => c.value == "fighter").level);
        if (!level) {
            return null;
        }
        const maxSpellLevel = FighterWarder.#getMaxSpellLevel(level);
        const spellSelectionInfo = character.getSpellSelectionInfo("fighter");
        let selectedSpells = spellSelectionInfo.map(i => i.spell.value);
        selectedSpells = allSpells.filter(s => selectedSpells.includes(s.name));
        const spellLevels = [];
        for (let i = 1; i <= maxSpellLevel; i++) {
            const spellLevelSlots = FighterWarder.#getSlotsForSpellLevel(level, i);
            const levelSpells = selectedSpells.filter(s => s.level == i).map(s => ({ title: s.title, alwaysPrepared: true }));
            spellLevels.push({
                level: i,
                slots: spellLevelSlots,
                spells: levelSpells
            });
        }
        return {
            title: `${FighterWarder.title} spells`,
            prepareSpells: false,
            spellLevels: spellLevels
        };
    }

    static #wardedCreatureTypes = [
        { name: "aberrations", title: "Aberrations" },
        { name: "celestials", title: "Celestials" },
        { name: "dragons", title: "Dragons" },
        { name: "elementals", title: "Elementals" },
        { name: "fey", title: "Fey" },
        { name: "fiends", title: "Fiends" },
        { name: "monstrosities", title: "Monstrosities" },
        { name: "undead", title: "Undead" }
    ];

    static #getSpellCount(level) {
        if (level == 3) {
            return 2;
        }
        if (level == 4) {
            return 1;
        }
        if (level == 7) {
            return 3;
        }
        if (level == 10) {
            return 1;
        }
        if (level == 13) {
            return 2;
        }
        if (level == 16) {
            return 1;
        }
        if (level == 19) {
            return 1;
        }
        return 0;
    }

    static #getMaxSpellLevel(level) {
        const slot = FighterWarder.spellSlots.find(ss => ss.level == level);
        if (slot) {
            return Math.max(...slot.spellLevels.map(sl => Number(sl.spellLevel)));
        }
        return 1;
    }

    static #spellSlots;
    static get spellSlots() {
        if (!FighterWarder.#spellSlots) {
            const spellSlots = [];
            spellSlots.push(FighterWarder.#addSpellLevel(1, []));
            spellSlots.push(FighterWarder.#addSpellLevel(2, []));
            spellSlots.push(FighterWarder.#addSpellLevel(3, [2]));
            spellSlots.push(FighterWarder.#addSpellLevel(4, [3]));
            spellSlots.push(FighterWarder.#addSpellLevel(5, [3]));
            spellSlots.push(FighterWarder.#addSpellLevel(6, [3]));
            spellSlots.push(FighterWarder.#addSpellLevel(7, [4, 2]));
            spellSlots.push(FighterWarder.#addSpellLevel(8, [4, 2]));
            spellSlots.push(FighterWarder.#addSpellLevel(9, [4, 2]));
            spellSlots.push(FighterWarder.#addSpellLevel(10, [4, 3]));
            spellSlots.push(FighterWarder.#addSpellLevel(11, [4, 3]));
            spellSlots.push(FighterWarder.#addSpellLevel(12, [4, 3]));
            spellSlots.push(FighterWarder.#addSpellLevel(13, [4, 3, 2]));
            spellSlots.push(FighterWarder.#addSpellLevel(14, [4, 3, 2]));
            spellSlots.push(FighterWarder.#addSpellLevel(15, [4, 3, 2]));
            spellSlots.push(FighterWarder.#addSpellLevel(16, [4, 3, 3]));
            spellSlots.push(FighterWarder.#addSpellLevel(17, [4, 3, 3]));
            spellSlots.push(FighterWarder.#addSpellLevel(18, [4, 3, 3]));
            spellSlots.push(FighterWarder.#addSpellLevel(19, [4, 3, 3, 1]));
            spellSlots.push(FighterWarder.#addSpellLevel(20, [4, 3, 3, 1]));
            FighterWarder.#spellSlots = spellSlots;
        }
        return FighterWarder.#spellSlots;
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
        const slot = FighterWarder.spellSlots.find(ss => ss.level == level);
        if (slot) {
            return slot.spellLevels.find(sl => sl.spellLevel == spellLevel)?.slots ?? 0;
        }
        return 0;
    }

    static #spells = [
        { name: "bless", level: 1 },
        { name: "cure-wounds", level: 1 },
        { name: "detect-evil-and-good", level: 1 },
        { name: "detect-magic", level: 1 },
        { name: "detect-poison-and-disease", level: 1 },
        { name: "healing-word", level: 1 },
        { name: "identify", level: 1 },
        { name: "magic-missile", level: 1 },
        { name: "protection-from-evil-and-good", level: 1 },
        { name: "purify-food-and-drink", level: 1 },
        { name: "sanctuary", level: 1 },
        { name: "shield", level: 1 },
        { name: "shield-of-faith", level: 1 },
        { name: "aid", level: 2 },
        { name: "calm-emotions", level: 2 },
        { name: "gentle-repose", level: 2 },
        { name: "knock", level: 2 },
        { name: "lesser-restoration", level: 2 },
        { name: "magic-weapon", level: 2 },
        { name: "prayer-of-healing", level: 2 },
        { name: "protection-from-poison", level: 2 },
        { name: "warding-bond", level: 2 },
        { name: "beacon-of-hope", level: 3 },
        { name: "counterspell", level: 3 },
        { name: "glyph-of-warding", level: 3 },
        { name: "magic-circle", level: 3 },
        { name: "mass-healing-word", level: 3 },
        { name: "protection-from-energy", level: 3 },
        { name: "slow", level: 3 },
        { name: "arcane-eye", level: 4 },
        { name: "locate-creature", level: 4 }
    ];
}
