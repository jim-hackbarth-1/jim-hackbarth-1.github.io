
export class MonkWayOfShadow {

    static get name() {
        return "monk-way-of-shadow";
    }

    static get title() {
        return "Way of Shadow";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/monk-way-of-shadow.html";
    }

    static get className() {
        return "monk";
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
        const level = Number(character.classes.find(c => c.value == "monk").level);

        // Shadow Arts
        if (level >= 3) {
            const shadowArtsHtml = `
                <p>
                    You can use your ki to duplicate the effects of certain spells. As an action, you can spend 2 ki points to cast Darkness, Darkvision, Pass Without Trace, or Silence, without providing material components. Additionally, you gain the Minor Illusion cantrip if you don't already know it.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${MonkWayOfShadow.name}-shadow-arts`, "Shadow Arts", shadowArtsHtml));
        }

        // Shadow Step
        if (level >= 6) {
            const shadowStepHtml = `
                <p>
                    You gain the ability to step from one shadow into another. When you are in dim light or darkness, as a bonus action you can teleport up to 60 feet to an unoccupied space you can see that is also in dim light or darkness. You then have advantage on the first melee attack you make before the end of the turn.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${MonkWayOfShadow.name}-shadow-step`, "Shadow Step", shadowStepHtml));
        }

        // Cloak of Shadows
        if (level >= 11) {
            const cloakOfShadowsHtml = `
                <p>
                    You have learned to become one with the shadows. When you are in an area of dim light or darkness, you can use your action to become invisible. You remain invisible until you make an attack, cast a spell, or are in an area of bright light.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${MonkWayOfShadow.name}-cloak-of-shadows`, "Cloak of Shadows", cloakOfShadowsHtml));
        }

        // Opportunist
        if (level >= 17) {
            const opportunistHtml = `
                 <p>
                    You can exploit a creature's momentary distraction when it is hit by an attack. Whenever a creature within 5 feet of you is hit by an attack made by a creature other than you, you can use your reaction to make a melee attack against that creature.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${MonkWayOfShadow.name}-opportunist`, "Opportunist", opportunistHtml));
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = MonkWayOfShadow.name;
            feature.cardSource = MonkWayOfShadow.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {
        const level = Number(character.classes.find(c => c.value == "monk").level);
        if (level >= 3) {
            spells.push("darkness");
            spells.push("darkvision");
            spells.push("pass-without-trace");
            spells.push("silence");
            spells.push("minor-illusion");
        }
    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }
}
