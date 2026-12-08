
export class MonkWayOfTheOpenHand {

    static get name() {
        return "monk-way-of-the-open-hand";
    }

    static get title() {
        return "Way of the Open Hand";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/monk-way-of-the-open-hand.html";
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

        // Open Hand Technique
        if (level >= 3) {
            const openHandTechniqueHtml = `
                <p>
                    You can manipulate your enemy’s ki when you harness your own. Whenever you hit a creature with one of the attacks granted by your Flurry of Blows, you can impose one of the following effects on that target:
                    <ul>
                        <li>It must succeed on a Dexterity saving throw or be knocked prone.</li>
                        <li>It must make a Strength saving throw. If it fails, you can push it up to 15 feet away from you.</li>
                        <li>It can’t take reactions until the end of your next turn.</li>
                    </ul>
                </p>
            `;
            const openHandTechniqueAttack = character.getAttackInfo(
                { target: "dc", attackAbility: "wisdom", saveAbility: "dexterity or strength" });
            tempFeatures.push(character.getFeatureCard(
                `${MonkWayOfTheOpenHand.name}-open-hand-technique`,
                "Open Hand Technique",
                openHandTechniqueHtml,
                MonkWayOfTheOpenHand.title,
                openHandTechniqueAttack));
        }

        // Wholeness of Body
        if (level >= 6) {
            const wholenessOfBodyHtml = `
                <p>
                    You gain the ability to heal yourself. As an action, you can regain ${3 * level} hit points. You must finish a long rest before you can use this feature again.
                </p>
            `;
            const wholenessOfBody = character.getFeatureCard(
                `${MonkWayOfTheOpenHand.name}-wholeness-of-body`, "Wholeness of Body", wholenessOfBodyHtml);
            wholenessOfBody.useInfo = { reset: "long-rest", uses: 1 };
            tempFeatures.push(wholenessOfBody);
        }

        // Tranquility
        if (level >= 11) {
            const tranquilityHtml = `
                <p>
                    You can enter a special meditation that surrounds you with an aura of peace. At the end of a long rest, you gain the effect of a sanctuary spell that lasts until the start of your next long rest (the spell can end early as normal). The saving throw DC for the spell equals 8 + your Wisdom modifier + your proficiency bonus.
                </p>
            `;
            const tranquility = character.getFeatureCard(`${MonkWayOfTheOpenHand.name}-tranquility`, "Tranquility", tranquilityHtml);
            tranquility.useInfo = { reset: "long-rest", uses: 1 };
            tempFeatures.push(tranquility);
        }

        // Quivering Palm
        if (level >= 3) {
            const quiveringPalmHtml = `
                <p>
                    You gain the ability to set up lethal vibrations in someone’s body. When you hit a creature with an unarmed strike, you can spend 3 ki points to start these imperceptible vibrations, which last for a number of days equal to your monk level. The vibrations are harmless unless you use your action to end them. To do so, you and the target must be on the same plane of existence. When you use this action, the creature must make a Constitution saving throw. If it fails, it is reduced to 0 hit points. If it succeeds, it takes 10d10 necrotic damage.
                </p>
                <p>
                    You can have only one creature under the effect of this feature at a time. You can choose to end the vibrations harmlessly without using an action.
                </p>
            `;
            const quiveringPalmAttack = character.getAttackInfo({ target: "dc", attackAbility: "wisdom", saveAbility: "constitution" });
            tempFeatures.push(character.getFeatureCard(
                `${MonkWayOfTheOpenHand.name}-quivering-palm`,
                "Quivering Palm",
                quiveringPalmHtml,
                MonkWayOfTheOpenHand.title,
                quiveringPalmAttack));
        }


        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = MonkWayOfTheOpenHand.name;
            feature.cardSource = MonkWayOfTheOpenHand.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {
        const level = Number(character.classes.find(c => c.value == "monk").level);
        if (level >= 11) {
            spells.push("sanctuary");
        }
    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }
}
