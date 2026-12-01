
export class FighterBattleMaster {

    static get name() {
        return "fighter-battle-master";
    }

    static get title() {
        return "Battle Master";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/fighter-battle-master.html";
    }

    static get className() {
        return "fighter";
    }

    static getSelections(character, classIndex) {
        const selections = [];
        const level = Number(character.classes.find(c => c.value == "fighter").level);
        if (level >= 3) {
            selections.push(character.getSelection(
                character.selections, `${FighterBattleMaster.name}-maneuvers`, "Maneuvers", 3));
            selections.push(character.getSelection(
                character.selections, `${FighterBattleMaster.name}-tool-proficiency`, "Tool proficiency", 1, [{ name: "tools" }]));
        }
        if (level >= 7) {
            selections.push(character.getSelection(
                character.selections, `${FighterBattleMaster.name}-maneuvers-level-7`, "Additional maneuvers - level 7", 2));
        }
        if (level >= 10) {
            selections.push(character.getSelection(
                character.selections, `${FighterBattleMaster.name}-maneuvers-level-10`, "Additional maneuvers - level 10", 2));
        }
        if (level >= 15) {
            selections.push(character.getSelection(
                character.selections, `${FighterBattleMaster.name}-maneuvers-level-15`, "Additional maneuvers - level 15", 2));
        }
        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        let options = [];
        if (selectionName.startsWith(`${FighterBattleMaster.name}-maneuvers`)) {
            const maneuvers = [...FighterBattleMaster.#maneuvers];
            for (const maneuver of maneuvers) {
                maneuver.html = FighterBattleMaster.#getManeuverHtml(maneuver.title, maneuver.content);
            }
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            const maneuverSelections = character.selections.filter(
                s => s.name != selectionName && s.name.startsWith(`${FighterBattleMaster.name}-maneuvers`));
            const selectedElsewhereValues = [];
            for (const maneuverSelection of maneuverSelections) {
                const values = maneuverSelection.values ?? [];
                for (const value of values) {
                    selectedElsewhereValues.push(value);
                }
            }
            let title = "Maneuvers (choose 3) ...";
            if (selectionName == `${FighterBattleMaster.name}-maneuvers-level-7`) {
                title = "Additional maneuvers - level 7 (choose 2) ...";
            }
            if (selectionName == `${FighterBattleMaster.name}-maneuvers-level-10`) {
                title = "Additional maneuvers - level 10 (choose 2) ...";
            }
            if (selectionName == `${FighterBattleMaster.name}-maneuvers-level-15`) {
                title = "Additional maneuvers - level 15 (choose 2) ...";
            }
            options = character.getSelectionOptions(maneuvers, selectedValues, selectedElsewhereValues, title, true);
        }
        if (selectionName == `${FighterBattleMaster.name}-tool-proficiency`) {
            let tools = [...sources.find(s => s.name == "tools").options];
            tools = tools.filter(t => t.properties && t.properties.some(p => p.name == "artisans-tools"));
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(tools, selectedValues, [], "Tool proficiency (choose 1) ...");
        }
        return options;
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const modifiers = [];
        const level = Number(character.classes.find(c => c.value == "fighter").level);
        if (level < 3) {
            character.removeSelection(`${FighterBattleMaster.name}-maneuvers`);
            character.removeSelection(`${FighterBattleMaster.name}-tool-proficiency`);
        } 
        if (level < 7) {
            character.removeSelection(`${FighterBattleMaster.name}-maneuvers-level-7`);
        }
        if (level < 10) {
            character.removeSelection(`${FighterBattleMaster.name}-maneuvers-level-10`);
        }
        if (level < 15) {
            character.removeSelection(`${FighterBattleMaster.name}-maneuvers-level-15`);
        }

        const toolProficiencies = character.selections.find(s => s.name == `${FighterBattleMaster.name}-tool-proficiency`)?.values ?? [];
        for (const toolProficiency of toolProficiencies) {
            if (toolProficiency.value) {
                modifiers.push({
                    name: `${FighterBattleMaster.name}-tool-proficiency-${toolProficiency.value}`,
                    title: "Tool proficiency",
                    value: toolProficiency.value,
                    target: "tool-proficiency"
                });
            }
        }

        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `subClass-${classIndex}`;
                modifier.sourcePropertyValue = FighterBattleMaster.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "fighter").level);

        // Combat Maneuvers
        if (level >= 3) {
            let superiorityDice = 4;
            let dieSize = 8;
            if (level >= 7) {
                superiorityDice = 5;
            }
            if (level >= 10) {
                dieSize = 10;
            }
            if (level >= 15) {
                superiorityDice = 6;
            }
            if (level >= 18) {
                dieSize = 12;
            }
            const combatManeuversHtml = `
                <p>
                    You learn maneuvers that are fueled by special dice called superiority dice.
                </p>
                <p>
                    Many maneuvers enhance an attack in some way. You can use only one maneuver per attack.
                </p>
                <p>
                    You have ${superiorityDice} superiority dice, which are d${dieSize}s. A superiority die is expended when you use it. You regain all of your expended superiority dice when you finish a short or long rest.
                </p>
            `;
            const combatManeuvers = character.getFeatureCard(
                `${FighterBattleMaster.name}-combat-maneuvers`, "Combat Maneuvers", combatManeuversHtml);
            combatManeuvers.useInfo = { reset: "short-rest", uses: superiorityDice };
            tempFeatures.push(combatManeuvers);
        }

        // Know Your Enemy
        if (level >= 7) {
            const knowYourEnemyHtml = `
                <p>
                    If you spend at least 1 minute observing or interacting with another creature outside combat, you can learn certain information about its capabilities compared to your own. The DM tells you if the creature is your equal, superior, or inferior in regard to two of the following characteristics of your choice:
                    <ul>
                        <li>Strength score</li>
                        <li>Dexterity score</li>
                        <li>Constitution score</li>
                        <li>Armor Class</li>
                        <li>Current hit points</li>
                        <li>Total class levels, if any</li>
                        <li>Fighter class levels, if any</li>
                    </ul>
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${FighterBattleMaster.name}-know-your-enemy`, "Know Your Enemy", knowYourEnemyHtml));
        }
       
        // Relentless
        if (level >= 15) {
            const relentlessHtml = `
                <p>
                    when you roll initiative and have no superiority dice remaining, you regain 1 superiority die.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${FighterBattleMaster.name}-relentless`, "Relentless", relentlessHtml));
        }

        // Maneuvers
        const maneuverSelections = character.selections.filter(s => s.name.startsWith(`${FighterBattleMaster.name}-maneuvers`));
        for (const maneuverSelection of maneuverSelections) {
            const values = maneuverSelection.values ?? [];
            for (const value of values) {
                if (value.value) {
                    const maneuver = FighterBattleMaster.#maneuvers.find(m => m.name == value.value);
                    tempFeatures.push(character.getFeatureCard(
                        `${FighterBattleMaster.name}-maneuver-${maneuver.name}`, `Combat maneuver - ${maneuver.title}`, `<p>${maneuver.content}</p>`));
                }
            }
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = FighterBattleMaster.name;
            feature.cardSource = FighterBattleMaster.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }

    static #maneuvers = [
        { name: "commanders-strike", title: "Commander's Strike", content: "When you take the Attack action on your turn, you can forgo one of your attacks and use a bonus action to direct one of your companions to strike. When you do so, choose a friendly creature who can see or hear you and expend one superiority die. That creature can immediately use its reaction to make one weapon attack, adding the superiority die to the attack's damage roll." },
        { name: "disarming-strike", title: "Disarming Attack", content: "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to disarm the target, forcing it to drop one item of your choice that it's holding. You add the superiority die to the attack's damage roll, and the target must make a Strength saving throw. On a failed save, it drops the object you choose. The object lands at its feet." },
        { name: "distracting-strike", title: "Distracting Strike", content: "When you hit a creature with a weapon attack, you can expend one superiority die to distract the creature, giving your allies an opening. You add the superiority die to the attack's damage roll. The next attack roll against the target by an attacker other than you has advantage if the attack is made before the start of your next turn." },
        { name: "evasive-footwork", title: "Evasive Footwork", content: "When you move, you can expend one superiority die, rolling the die and adding the number rolled to your AC until you stop moving." },
        { name: "feinting-attack", title: "Feinting Attack", content: "You can expend one superiority die and use a bonus action on your turn to feint, choosing one creature within 5 feet of you as your target. You have advantage on your next attack roll against that creature this turn. If that attack hits, add the superiority die to the attack's damage roll." },
        { name: "goading-attack", title: "Goading Attack", content: "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to goad the target into attacking you. You add the superiority die to the attack's damage roll, and the target must make a Wisdom saving throw. On a failed save, the target has disadvantage on all attack rolls against targets other than you until the end of your next turn." },
        { name: "lunging-attack", title: "Lunging Attack", content: "When you make a melee weapon attack on your turn, you can expend one superiority die to increase your reach for that attack by 5 feet. If you hit, you add the superiority die to the attack's damage roll." },
        { name: "maneuvering-attack", title: "Maneuvering Attack", content: "When you hit a creature with a weapon attack, you can expend one superiority die to maneuver one of your comrades into a more advantageous position. You add the superiority die to the attack's damage roll, and you choose a friendly creature who can see or hear you. That creature can use its reaction to move up to half its speed without provoking opportunity attacks from the target of your attack." },
        { name: "menacing-attack", title: "Menacing Attack", content: "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to frighten the target. You add the superiority die to the attack's damage roll, and the target must make a Wisdom saving throw. On a failed save, it is frightened of you until the end of your next turn." },
        { name: "parry", title: "Parry", content: "When another creature damages you with a melee attack, you can use your reaction and expend one superiority die to reduce the damage by the number you roll on your superiority die + your Dexterity modifier." },
        { name: "precision-attack", title: "Precision Attack", content: "When you make a weapon attack roll against a creature, you can expend one superiority die to add it to the roll. You can use this maneuver before or after making the attack roll, but before any effects of the attack are applied." },
        { name: "pushing-attack", title: "Pushing Attack", content: "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to drive the target back. You add the superiority die to the attack's damage roll, and if the target is Large or smaller, it must make a Strength saving throw. On a failed save, you push the target up to 15 feet away from you." },
        { name: "rally", title: "Rally", content: "On your turn, you can use a bonus action and expend one superiority die to bolster the resolve of one of your companions. When you do so, choose a friendly creature who can see or hear you. That creature gains temporary hit points equal to the superiority die roll + your Charisma modifier." },
        { name: "riposte", title: "Riposte", content: "When a creature misses you with a melee attack, you can use your reaction and expend one superiority die to make a melee weapon attack against the creature. If you hit, you add the superiority die to the attack's damage roll." },
        { name: "sweeping-attack", title: "Sweeping Attack", content: "When you hit a creature with a melee weapon attack, you can expend one superiority die to attempt to damage another creature with the same attack. Choose another creature within 5 feet of the original target and within your reach. If the original attack roll would hit the second creature, it takes damage equal to the number you roll on your superiority die. The damage is of the same type dealt by the original attack." },
        { name: "trip-attack", title: "Trip Attack", content: "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to knock the target down. You add the superiority die to the attack's damage roll, and if the target is Large or smaller, it must make a Strength saving throw. On a failed save, you knock the target prone." }
    ];

    static #getManeuverHtml(title, content) {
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
}
