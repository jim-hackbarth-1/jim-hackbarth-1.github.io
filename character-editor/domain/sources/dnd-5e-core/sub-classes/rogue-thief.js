
export class RogueThief {

    static get name() {
        return "rogue-thief";
    }

    static get title() {
        return "Thief";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/rogue-thief.html";
    }

    static get className() {
        return "rogue";
    }

    static getSelections(character, classIndex) {
        return [];
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {

    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "rogue").level);

        // Fast Hands
        if (level >= 3) {
            const fastHandsHtml = `
                <p>
                    You can use the bonus action granted by your Cunning Action to make a Dexterity (Sleight of Hand) check, use your thieves' tools to disarm a trap or open a lock, or take the Use an Object action.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${RogueThief.name}-fast-hands`, "Fast Hands", fastHandsHtml));
        }

        // Second-Story Work
        if (level >= 3) {
            const dexModifier = character.getAbilityScoreModifier("dexterity");
            const secondStoryWorkHtml = `
                <p>
                    You gain the ability to climb faster than normal; climbing no longer costs you extra movement.
                </p>
                <p>
                    In addition, when you make a running jump, the distance you cover increases by ${dexModifier} feet.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${RogueThief.name}-second-story-work`, "Second-Story Work", secondStoryWorkHtml));
        }

        // Supreme Sneak
        if (level >= 9) {
            const supremeSneakHtml = `
                <p>
                    You have advantage on a Dexterity (Stealth) check if you move no more than half your speed on the same turn.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${RogueThief.name}-supreme-sneak`, "Supreme Sneak", supremeSneakHtml));
        }

        // Use Magic Device
        if (level >= 13) {
            const useMagicDeviceHtml = `
                <p>
                    You have learned enough about the workings of magic that you can improvise the use of items even when they are not intended for you. You ignore all class, race, and level requirements on the use of magic items.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${RogueThief.name}-use-magic-device`, "Use Magic Device", useMagicDeviceHtml));
        }

        // Thief's Reflexes
        if (level >= 17) {
            const thiefsReflexesHtml = `
                <p>
                    You have become adept at laying ambushes and quickly escaping danger. You can take two turns during the first round of any combat. You take your first turn at your normal initiative and your second turn at your initiative minus 10. You can't use this feature when you are surprised.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${RogueThief.name}-thiefs-reflexes`, "Thief's Reflexes", thiefsReflexesHtml));
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = RogueThief.name;
            feature.cardSource = RogueThief.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }
}
