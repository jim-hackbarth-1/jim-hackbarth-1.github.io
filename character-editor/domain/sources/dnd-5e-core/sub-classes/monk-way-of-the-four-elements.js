
export class MonkWayOfTheFourElements {

    static get name() {
        return "monk-way-of-the-four-elements";
    }

    static get title() {
        return "Way of the Four Elements";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/monk-way-of-the-four-elements.html";
    }

    static get className() {
        return "monk";
    }

    static getSelections(character, classIndex) {
        const selections = [];
        const characterClass = character.classes.find(c => c.value == "monk");
        const selectionInfo = MonkWayOfTheFourElements.#getSelectionInfo(character);
        const levels = [3, 6, 11, 17];
        for (const level of levels) {
            if (Number(characterClass.level) >= level) {
                const currentSelections = selectionInfo
                    .filter(i => i.selectedLevel == level && !i.isReplacement)
                    .map(i => ({ value: i.value, text: i.text }));
                if (currentSelections.length == 0) {
                    let selectionText = `Elemental Discipline - Level ${level} (choose 1) ...`;
                    if (level == 3) {
                        selectionText = `Elemental Discipline - Level ${level} (choose 2) ...`;
                    }
                    currentSelections.push({ value: null, text: selectionText });
                }
                let lockedByReplacement = false;
                if (level >= 6 && currentSelections.length > 0 && currentSelections[0].value) {
                    const currentSelection = currentSelections[0].value;
                    lockedByReplacement = selectionInfo.some(i => i.value == currentSelection && i.replacedLevel);

                }
                selections.push({
                    name: `${MonkWayOfTheFourElements.name}-elemental-discipline-level-${level}`,
                    title: `Elemental Discipline - Level ${level}`,
                    maxSelections: (level == 3) ? 2 : 1,
                    locked: lockedByReplacement,
                    alertMessage: lockedByReplacement ? "Disabled: Selection has been replaced" : null,
                    sources: [],
                    currentSelections: currentSelections
                });
                if (level >= 6) {
                    const currentReplacedSelections = selectionInfo
                        .filter(i => i.replacedLevel == level)
                        .map(i => ({ value: i.value, text: i.text }));
                    if (currentReplacedSelections.length == 0) {
                        currentReplacedSelections.push(
                            { value: null, text: `Elemental Discipline Replaced - Level ${level} (optional, choose 1) ...` });
                    }
                    const currentReplacementSelections = selectionInfo
                        .filter(i => i.selectedLevel == level && i.isReplacement)
                        .map(i => ({ value: i.value, text: i.text }));
                    if (currentReplacementSelections.length == 0) {
                        currentReplacementSelections.push(
                            { value: null, text: `Elemental Discipline Replacement - Level ${level} (optional, choose 1) ...` });
                    }
                    const replacedLocked = currentReplacementSelections.length > 0 && currentReplacementSelections[0].value;
                    const replacementLocked = currentReplacedSelections.length == 0 || !currentReplacedSelections[0].value;
                    selections.push({
                        name: `${MonkWayOfTheFourElements.name}-elemental-discipline-replaced-level-${level}`,
                        title: `Elemental Discipline Replaced - Level ${level} (optional)`,
                        maxSelections: 1,
                        locked: replacedLocked,
                        alertMessage: replacedLocked ? "Locked: Replacement selected" : null,
                        sources: [],
                        currentSelections: currentReplacedSelections
                    });
                    selections.push({
                        name: `${MonkWayOfTheFourElements.name}-elemental-discipline-replacement-level-${level}`,
                        title: `Elemental Discipline Replacement - Level ${level} (optional)`,
                        maxSelections: 1,
                        locked: replacementLocked,
                        alertMessage: replacementLocked ? "Locked: Replaced selection required" : null,
                        sources: [],
                        currentSelections: currentReplacementSelections
                    });
                }
            }
        }
        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        const disciplines = [...MonkWayOfTheFourElements.#disciplines];
        const selectionInfo = MonkWayOfTheFourElements.#getSelectionInfo(character);
        const levels = [3, 6, 11, 17];
        for (const level of levels) {
            if (selectionName == `${MonkWayOfTheFourElements.name}-elemental-discipline-level-${level}`) {
                return MonkWayOfTheFourElements.#getDisciplineOptions(disciplines, selectionInfo, level);
            }
            if (selectionName == `${MonkWayOfTheFourElements.name}-elemental-discipline-replaced-level-${level}`) {
                return MonkWayOfTheFourElements.#getReplacedDisciplineOptions(disciplines, selectionInfo, level);
            }
            if (selectionName == `${MonkWayOfTheFourElements.name}-elemental-discipline-replacement-level-${level}`) {
                return MonkWayOfTheFourElements.#getReplacementDisciplineOptions(disciplines, selectionInfo, level);
            }
        }
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const characterLevel = Number(character.classes.find(c => c.value == "monk").level);
        const levels = [3, 6, 11, 17];
        for (const level of levels) {
            if (level > characterLevel) {
                character.removeSelection(`${MonkWayOfTheFourElements.name}-elemental-discipline-level-${level}`);
                character.removeSelection(`${MonkWayOfTheFourElements.name}-elemental-discipline-replaced-level-${level}`);
                character.removeSelection(`${MonkWayOfTheFourElements.name}-elemental-discipline-replacement-level-${level}`);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];

        // Disiplines
        const selections = MonkWayOfTheFourElements.#getSelectionInfo(character).filter(s => !s.replacedLevel);
        for (const selection of selections) {
            const discipline = MonkWayOfTheFourElements.#disciplines.find(d => d.name == selection.value);
            let attackInfo = null;
            if (discipline.saveAbility) {
                attackInfo = character.getAttackInfo({ target: "dc", attackAbility: "wisdom", saveAbility: discipline.saveAbility });
            }
            tempFeatures.push(character.getFeatureCard(
                `${MonkWayOfTheFourElements.name}-discipline-${discipline.name}`, discipline.title, discipline.content, MonkWayOfTheFourElements.title, attackInfo));
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = MonkWayOfTheFourElements.name;
            feature.cardSource = MonkWayOfTheFourElements.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {
        const selections = MonkWayOfTheFourElements.#getSelectionInfo(character).filter(s => !s.replacedLevel);
        for (const selection of selections) {
            const discipline = MonkWayOfTheFourElements.#disciplines.find(d => d.name == selection.value);
            if (discipline.spell) {
                spells.push(discipline.spell);
            }
        }
    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }

    static #getSelectionInfo(character) {
        const items = [];
        const levels = [3, 6, 11, 17];
        for (const level of levels) {
            let selectionName = `${MonkWayOfTheFourElements.name}-elemental-discipline-level-${level}`;
            let selections = MonkWayOfTheFourElements.#getSelection(character, selectionName);
            for (const selection of selections) {
                items.push({
                    value: selection.value,
                    text: selection.text,
                    selectedLevel: level
                });
            }
            selectionName = `${MonkWayOfTheFourElements.name}-elemental-discipline-replacement-level-${level}`;
            selections = MonkWayOfTheFourElements.#getSelection(character, selectionName);
            for (const selection of selections) {
                items.push({
                    value: selection.value,
                    text: selection.text,
                    selectedLevel: level,
                    isReplacement: true
                });
            }
            selectionName = `${MonkWayOfTheFourElements.name}-elemental-discipline-replaced-level-${level}`;
            selections = MonkWayOfTheFourElements.#getSelection(character, selectionName);
            for (const selection of selections) {
                const item = items.find(i => i.value == selection.value);
                item.replacedLevel = level;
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

    static #getDisciplineOptions(disciplines, selectionInfo, level) {
        const options = [];
        const currentSelections = selectionInfo
            .filter(i => i.selectedLevel == level && !i.isReplacement)
            .map(i => ({ value: i.value, text: i.text }));
        for (const discipline of disciplines) {
            let isSelected = currentSelections.some(s => s.value == discipline.name);
            let isDisabled = false;
            let disabledReason = null;
            if (level == 3 && discipline.name == "elemental-attunement") {
                isSelected = true;
                isDisabled = true;
                disabledReason = "Disabled: Required selection at level 3";
            }

            // is selected elsewhere
            const isSelectedElsewhere = selectionInfo
                .some(i => i.value == discipline.name && (i.selectedLevel != level || i.isReplacement));
            if (isSelectedElsewhere) {
                isDisabled = true;
                disabledReason = "Disabled: Selected at other level or as replacement";
            }

            // is replaced
            const isReplaced = selectionInfo.some(i => i.value == discipline.name && i.replacedLevel);
            if (isReplaced) {
                isDisabled = true;
                disabledReason = "Disabled: Selection has been replaced";
            }

            if (level >= discipline.minLevel) {
                options.push({
                    value: discipline.name,
                    text: discipline.title,
                    hasDetail: true,
                    isSelected: isSelected,
                    isDisabled: isDisabled,
                    disabledReason: disabledReason,
                    html: MonkWayOfTheFourElements.#getDisciplineHtml(discipline.title, discipline.content)
                });
            }
        }
        let text = `Elemental Discipline - Level ${level} (choose 1) ...`;
        if (level == 3) {
            text = `Elemental Discipline - Level ${level} (choose 2) ...`;
        }
        options.unshift({ value: null, text: text, hideCheckbox: true });
        return options;
    }

    static #getReplacedDisciplineOptions(disciplines, selectionInfo, level) {
        const options = [];
        const currentSelections = selectionInfo
            .filter(i => i.replacedLevel == level)
            .map(i => ({ value: i.value, text: i.text }));
        for (const discipline of disciplines) {
            const selection = selectionInfo.find(i => i.value == discipline.name);
            if (selection && selection.selectedLevel < level) {
                const isSelected = selection.replacedLevel == level;
                let isDisabled = false;
                let disabledReason = null;
                if (selection.replacedLevel && selection.replacedLevel != level) {
                    isDisabled = true;
                    disabledReason = "Disabled: Replaced at other level"
                }
                options.push({
                    value: discipline.name,
                    text: discipline.title,
                    hasDetail: true,
                    isSelected: isSelected,
                    isDisabled: isDisabled,
                    disabledReason: disabledReason,
                    html: MonkWayOfTheFourElements.#getDisciplineHtml(discipline.title, discipline.content)
                });
            }
        }
        options.unshift(
            { value: null, text: `Elemental Discipline Replaced - Level ${level} (optional, choose 1) ...`, hideCheckbox: true });
        return options;
    }

    static #getReplacementDisciplineOptions(disciplines, selectionInfo, level) {
        const options = [];
        const currentSelections = selectionInfo
            .filter(i => i.selectedLevel == level && i.isReplacement)
            .map(i => ({ value: i.value, text: i.text }));
        for (const discipline of disciplines) {
            let isSelected = currentSelections.some(s => s.value == discipline.name);
            let isDisabled = false;
            let disabledReason = null;

            // is selected elsewhere
            const isSelectedElsewhere = selectionInfo
                .some(i => i.value == discipline.name && (i.selectedLevel != level || !i.isReplacement));
            if (isSelectedElsewhere) {
                isDisabled = true;
                disabledReason = "Disabled: Selected at other level";
            }

            // is replaced
            const isReplaced = selectionInfo.some(i => i.value == discipline.name && i.replacedLevel);
            if (isReplaced) {
                isDisabled = true;
                disabledReason = "Disabled: Selection has been replaced";
            }

            if (level >= discipline.minLevel) {
                options.push({
                    value: discipline.name,
                    text: discipline.title,
                    hasDetail: true,
                    isSelected: isSelected,
                    isDisabled: isDisabled,
                    disabledReason: disabledReason,
                    html: MonkWayOfTheFourElements.#getDisciplineHtml(discipline.title, discipline.content)
                });
            }
        }
        options.unshift(
            { value: null, text: `Elemental Discipline Replacement - Level ${level} (optional, choose 1) ...`, hideCheckbox: true });
        return options;
    }

    static #disciplines = [
        {
            name: "breath-of-winter",
            title: "Breath of Winter",
            minLevel: 17,
            spell: "cone-of-cold",
            content: `<p>You can spend 6 ki points to cast Cone of Cold.</p>`
        },
        {
            name: "clench-of-the-north-wind",
            title: "Clench of the North Wind",
            minLevel: 6,
            spell: "hold-person",
            content: `<p>You can spend 3 ki points to cast Hold Person.</p>`
        },
        {
            name: "elemental-attunement",
            title: "Elemental Attunement",
            minLevel: 3,
            content: `
                <p>
                    You can use your action to briefly control elemental forces within 30 feet of you, causing one of the following effects of your choice:
                    <ul>
                        <li>Create a harmless, instantaneous sensory effect related to air, earth, fire, or water such as a shower of sparks, a puff of wind, a spray of light mist, or a gentle rumbling of stone.</li>
                        <li>Instantaneously light or snuff out a candle, a torch, or a small campfire.</li>
                        <li>Chill or warm up to 1 pound of nonliving material for up to 1 hour.</li>
                        <li>Cause earth, fire, water, or mist that can fit within a 1-foot cube to shape itself into a crude form you designate for 1 minute.</li>
                    </ul>
                </p>
            ` },
        {
            name: "eternal-mountain-defense",
            title: "Eternal Mountain Defense",
            minLevel: 17,
            spell: "stoneskin",
            content: `<p>You can spend 5 ki points to cast Stoneskin, targeting yourself.</p>`
        },
        {
            name: "fangs-of-the-fire-snake",
            title: "Fangs of the Fire Snake",
            minLevel: 3,
            content: `<p>When you use the Attack action on your turn, you can spend 1 ki point to cause tendrils of flame to stretch out from your fists and feet. Your reach with your unarmed strikes increases by 10 feet for that action, as well as the rest of the turn. A hit with such an attack deals fire damage instead of bludgeoning damage, and if you spend 1 ki point when the attack hits, it also deals an extra 1d10 fire damage.</p>`
        },
        {
            name: "fist-of-four-thunders",
            title: "Fist of Four Thunders",
            minLevel: 3,
            spell: "thunderwave",
            content: `<p>You can spend 2 ki points to cast Thunderwave.</p>`
        },
        {
            name: "fist-of-unbroken-air",
            title: "Fist of Unbroken Air",
            minLevel: 3,
            saveAbility: "strength",
            content: `<p>You can create a blast of compressed air that strikes like a mighty fist. As an action, you can spend 2 ki points and choose a creature within 30 feet of you. That creature must make a Strength saving throw. On a failed save, the creature takes 3d10 bludgeoning damage, plus an extra 1d10 bludgeoning damage for each additional ki point you spend, and you can push the creature up to 20 feet away from you and knock it prone. On a successful save, the creature takes half as much damage, and you don't push it or knock it prone.</p>`
        },
        {
            name: "flames-of-the-phoenix",
            title: "Flames of the Phoenix",
            minLevel: 11,
            spell: "fireball",
            content: `<p>You can spend 4 ki points to cast Fireball.</p>`
        },
        {
            name: "gong-of-the-summit",
            title: "Gong of the Summit",
            minLevel: 6,
            spell: "shatter",
            content: `<p>You can spend 3 ki points to cast Shatter.</p>`
        },
        {
            name: "mist-stance",
            title: "Mist Stance",
            minLevel: 11,
            content: `<p>You can spend 4 ki points to cast Gaseous Form, targeting yourself.</p>`
        },
        {
            name: "ride-the-wind",
            title: "Ride the Wind",
            minLevel: 11,
            spell: "fly",
            content: `<p>You can spend 4 ki points to cast Fly, targeting yourself.</p>`
        },
        {
            name: "river-of-hungry-flame",
            title: "River of Hungry Flame",
            minLevel: 17,
            spell: "wall-of-fire",
            content: `<p>You can spend 5 ki points to cast Wall of Fire.</p>`
        },
        {
            name: "rush-of-the-gale-spirits",
            title: "Rush of the Gale Spirits",
            minLevel: 3,
            spell: "gust-of-wind",
            content: `<p>You can spend 2 ki points to cast Gust of Wind.</p>`
        },
        {
            name: "shape-of-the-flowing-river",
            title: "Shape the Flowing River",
            minLevel: 3,
            content: `<p>As an action, you can spend 1 ki point to choose an area of ice or water no larger than 30 feet on a side within 120 feet of you. You can change water to ice within the area and vice versa, and you can reshape ice in the area in any manner you choose. You can raise or lower the ice's elevation, create or fill in a trench, erect or flatten a wall, or form a pillar. The extent of any such changes can't exceed half the area's largest dimension. For example, if you affect a 30-foot square, you can create a pillar up to 15 feet high, raise or lower the square's elevation by up to 15 feet, dig a trench up to 15 feet deep, and so on. You can't shape the ice to trap or injure a creature in the area.</p>`
        },
        {
            name: "sweeping-cinder-strike",
            title: "Sweeping Cinder Strike",
            minLevel: 3,
            spell: "burning-hands",
            content: `<p>You can spend 2 ki points to cast Burning Hands.</p>`
        },
        {
            name: "water-whip",
            title: "Water Whip",
            minLevel: 3,
            saveAbility: "dexterity",
            content: `<p>You can spend 2 ki points as an action to create a whip of water that shoves and pulls a creature to unbalance it. A creature that you can see that is within 30 feet of you must make a Dexterity saving throw. On a failed save, the creature takes 3d10 bludgeoning damage, plus an extra 1d10 bludgeoning damage for each additional ki point you spend, and you can either knock it prone or pull it up to 25 feet closer to you. On a successful save, the creature takes half as much damage, and you don't pull it or knock it prone.</p>`
        },
        {
            name: "wave-of-rolling-earth",
            title: "Wave of Rolling Earth",
            minLevel: 17,
            spell: "wall-of-stone",
            content: `<p>You can spend 6 ki points to cast Wall of Stone.</p>`
        }
    ];

    static #getDisciplineHtml(title, content) {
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
}
