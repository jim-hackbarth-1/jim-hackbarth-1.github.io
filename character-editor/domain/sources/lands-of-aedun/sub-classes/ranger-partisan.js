
export class RangerPartisan {

    static get name() {
        return "ranger-partisan";
    }

    static get title() {
        return "Partisan";
    }

    static get htmlPath() {
        return "lands-of-aedun/sub-classes/ranger-partisan.html";
    }

    static get className() {
        return "ranger";
    }

    static getSelections(character, classIndex) {
        // lvl 3 and lvl 7: tinker’s tools, smith’s tools, leatherworker’s tools, thieves’ tools, or the poisoner’s kit.
        const selections = [];
        const level = Number(character.classes.find(c => c.value == "ranger").level);
        if (level >= 3) {
            selections.push(character.getSelection(
                character.selections, `${RangerPartisan.name}-tool-proficiency-level-3`, "Tool proficiency - Level 3", 1, [{ name: "tools" }]));
        }
        if (level >= 7) {
            selections.push(character.getSelection(
                character.selections, `${RangerPartisan.name}-tool-proficiency-level-7`, "Tool proficiency - Level 7", 1, [{ name: "tools" }]));
        }
        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        let options = [];
        const partisanTools = ["leatherworkers-tools", "poisoners-kit", "smiths-tools", "thieves-tools", "tinkers-tools"];
        if (selectionName == `${RangerPartisan.name}-tool-proficiency-level-3`) {
            let tools = [...sources.find(s => s.name == "tools").options];
            tools = tools.filter(t => partisanTools.includes(t.name));
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            const selectedElsewhere = character.modifiers
                .filter(m => m.target == "tool-proficiency" && !selectedValues.some(sv => sv.value == m.value?.value))
                .map(m => m.value);
            options = character.getSelectionOptions(tools, selectedValues, selectedElsewhere, "Tool proficiency - Level 3 (choose 1) ...");
        }
        if (selectionName == `${RangerPartisan.name}-tool-proficiency-level-7`) {
            let tools = [...sources.find(s => s.name == "tools").options];
            tools = tools.filter(t => partisanTools.includes(t.name));
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            const selectedElsewhere = character.modifiers
                .filter(m => m.target == "tool-proficiency" && !selectedValues.some(sv => sv.value == m.value?.value))
                .map(m => m.value);
            options = character.getSelectionOptions(tools, selectedValues, selectedElsewhere, "Tool proficiency - Level 7 (choose 1) ...");
        }
        return options;
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const modifiers = [];
        const level = Number(character.classes.find(c => c.value == "ranger").level);
        if (level >= 3) {
            modifiers.push({
                name: `${RangerPartisan.name}-tool-proficiency-disguise-kit`,
                title: "Tool proficiency",
                value: "disguise-kit",
                target: "tool-proficiency"
            });
        }
        if (level >= 7) {
            modifiers.push({
                name: `${RangerPartisan.name}-tool-proficiency-herbalism-kit`,
                title: "Tool proficiency",
                value: "herbalism-kit",
                target: "tool-proficiency"
            });
            modifiers.push({
                name: `${RangerPartisan.name}-skill-bonus-deception`,
                title: "Skill modifier",
                value: 5,
                target: "skill:deception"
            });
            modifiers.push({
                name: `${RangerPartisan.name}-skill-bonus-survival`,
                title: "Skill modifier",
                value: 5,
                target: "skill:survival"
            });
        }

        const selectedTools = [];
        let tools = character.selections.find(s => s.name == `${RangerPartisan.name}-tool-proficiency-level-3`)?.values ?? [];
        if (tools.length > 0 && tools[0].value) {
            selectedTools.push(tools[0])
        }
        tools = character.selections.find(s => s.name == `${RangerPartisan.name}-tool-proficiency-level-7`)?.values ?? [];
        if (tools.length > 0 && tools[0].value && !selectedTools.some(st => st.value == tools[0].value)) {
            selectedTools.push(tools[0])
        }
        for (const tool of selectedTools) {
            modifiers.push({
                name: `${RangerPartisan.name}-tool-proficiency-${tool.value}`,
                title: "Tool proficiency",
                value: tool.value,
                target: "tool-proficiency"
            });
        }

        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `subClass-${classIndex}`;
                modifier.sourcePropertyValue = RangerPartisan.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {

        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "ranger").level);

        if (level >= 3) {

            // Partisan skills
            const partisanSkillsHtml = `
                <p>
                    You can use your action and expend one spell slot to focus your awareness on the region around you. You can sense any creatures within 1 mile of you (or within up to 6 miles if you are in your favored terrain) that are tracking you or are aware of your presence.  If the creatures are tracking you, the approximate number and direction of the creatures are known to you.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${RangerPartisan.name}-partisan-skills`, "Partisan skills", partisanSkillsHtml));

            // Cell tactics
            let cellTacticsTitle = "Cell Tactics";
            let cellTacticsHtml = `
                <p>
                    You and your allies have learned combat tactics to fight as a deadly unit. Once on each of your turns when you make a weapon attack, an ally of your choice can make a weapon attack using their reaction.
                </p>
                `;
            if (level >= 15) {
                cellTacticsHtml = `
                    <p>
                        You and your allies have become a supreme tactical fighting force.  Once per turn when you attack, all allies can use their reaction to make an additional attack.
                    </p>
                 `;
                cellTacticsTitle = "Improved Cell Tactics"
            }
            tempFeatures.push(character.getFeatureCard(`${RangerPartisan.name}-cell-tactics`, cellTacticsTitle, cellTacticsHtml));
        }

        if (level >= 7) {

            // Hidden weapon
            const hiddenWeaponHtml = `
                <p>
                    You have learned to craft hidden weapons.  The weapon appears as a cane, a map case, fishing tackle, a shepherd’s crook, a spyglass, a musical instrument, or any other such common item. The hidden weapon will not be detected unless it is being closely examined.  In that case, the examiner makes an Intelligence (Investigation) check contested by the ranger’s Wisdom to detect the true nature of the item. The ordinary rules for crafting items apply to hidden weapons. A hidden weapon has a cost twice that of an ordinary weapon of the same kind.  For example, a longsword costs 15 gp.  A hidden longsword costs 30 gp and takes 6 days to craft (5gp of value per day of downtime).
                </p>
                <p>
                    The first time you attack with a hidden weapon in a combat you may first use a bonus action to draw the weapon and make an additional attack. The bonus attack is made with advantage, and any hit is a critical hit.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${RangerPartisan.name}-hidden-weapon`, "Hidden weapon", hiddenWeaponHtml));
        }

        if (level >= 11) {

            // Partisan network
            const partisanNetworkHtml = `
                <p>
                    You have learned the secret codes and pass phrases allowing you to find and identify sleeper agents in your organization and can use these contacts to gain access to safe houses, food, shelter, and information.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${RangerPartisan.name}-partisan-network`, "Partisan network", partisanNetworkHtml));

            // Partisan cell defense
            const partisanCellDefenseHtml = `
                <p>
                    You and your allies have improved your combat tactics to make it more difficult for enemies to hit you when fighting together.  You and each ally within 5 feet of you gain a +2 armor class bonus, when at least one ally is within 5 feet.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${RangerPartisan.name}-partisan-cell-defense`, "Partisan cell defense", partisanCellDefenseHtml));
        }

        if (level >= 15) {

            // Ruthless partisan
            const ruthlessPartisanHtml = `
                <p>
                    Once per turn when you roll damage for a melee weapon attack, you can reroll the weapon’s damage dice and use either total.
                </p>
                <p>
                    In addition, on each of your turns in combat you may take a bonus action to take the Dash, Disengage, Dodge, Hide, or Use an Object action.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${RangerPartisan.name}-ruthless-partisan`, "Ruthless partisan", ruthlessPartisanHtml));
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = RangerPartisan.name;
            feature.cardSource = RangerPartisan.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }

}
