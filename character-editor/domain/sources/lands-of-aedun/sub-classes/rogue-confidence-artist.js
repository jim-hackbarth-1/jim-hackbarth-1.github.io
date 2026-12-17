
export class RogueConfidenceArtist {

    static get name() {
        return "rogue-confidence-artist";
    }

    static get title() {
        return "Confidence Artist";
    }

    static get htmlPath() {
        return "lands-of-aedun/sub-classes/rogue-confidence-artist.html";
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
        const modifiers = [];
        const level = Number(character.classes.find(c => c.value == "rogue").level);
        if (level >= 9) {
            modifiers.push({
                name: `${RogueConfidenceArtist.name}-skill-bonus-deception`,
                title: "Skill modifier",
                value: 5,
                target: "skill:deception"
            });
            modifiers.push({
                name: `${RogueConfidenceArtist.name}-skill-bonus-persuasion`,
                title: "Skill modifier",
                value: 5,
                target: "skill:persuasion"
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `subClass-${classIndex}`;
                modifier.sourcePropertyValue = RogueConfidenceArtist.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "rogue").level);
        const charismaModifier = Number(character.getAbilityScoreModifier("charisma"));

        // Showman
        if (level >= 3) {
            const showmanUses = (charismaModifier < 1) ? 1 : charismaModifier;
            const showmanUseLabel = (showmanUses < 2) ? "1 time" : `${showmanUses} times`
            const showmanHtml = `
                <p>
                    As a bonus action, you execute an eye-catching, flamboyant, flourish or trick.  A flash and small puff of colored smoke, a sudden spray of paper flower petals, a surprisingly convincing animal noise, etc. For one round, creatures who are not your allies, who are within 30 feet of you, and can see or hear you (depending on the nature of your flourish) have a -2 penalty to their armor class and a -2 penalty to saving throws from attacks made by your allies.
                </p>
                <p>
                    In addition, an unallied creature that is concentrating on a spell must make a Wisdom save (with a -2 penalty) or lose concentration on their spell.
                </p>
                <p>
                    You can use this feature ${showmanUseLabel} between short rests.
                </p>
            `;
            const showmanAttackInfo = character.getAttackInfo({ target: "dc", attackAbility: "charisma", saveAbility: "wisdom" });
            const showman = character.getFeatureCard(
                `${RogueConfidenceArtist.name}-showman`, "Showman", showmanHtml, RogueConfidenceArtist.title, showmanAttackInfo);
            showman.useInfo = { reset: "short-rest", uses: showmanUses };
            tempFeatures.push(showman);
        }

        // Lucky
        if (level >= 13) {
            const luckyHtml = `
                <p>
                    You have inexplicable luck that seems to kick in at just the right moment.  Whenever you make an attack roll, an ability check, or a saving throw, you can spend one luck point to roll an additional d20. You can choose to spend one of your luck points after you roll the die, but before the outcome is determined. You choose which of the d20s is used for the attack roll, ability check, or saving throw.
                </p>
                <p>
                    You may use this feature three times between long rests.
                </p>
            `;
            const lucky = character.getFeatureCard(`${RogueConfidenceArtist.name}-lucky`, "Lucky", luckyHtml);
            lucky.useInfo = { reset: "long-rest", uses: 3 };
            tempFeatures.push(lucky);
        }

        // Big finish
        if (level >= 17) {
            const bigFinishHtml = `
                <p>
                    Your showmanship has reached epic heights.  You astound, you amaze, you stun!  You literally stun.  As a bonus action, you execute your big finish (whatever that might be).  All unallied creatures within 30 feet who can see or hear you make a Wisdom (Perception) save vs. Charisma (Performance).  On a failed save the creature is stunned for one round.  On a successful save the creature has disadvantage on attack roles and saving throws for one round. If the creature was concentrating on a spell, they have lost concentration.
                </p>
                <p>
                    This feature may be used once between short rests.
                </p>
            `;
            const bigFinishAttackInfo = character.getAttackInfo({ target: "dc", attackAbility: "charisma", saveAbility: "wisdom" });
            const bigFinish = character.getFeatureCard(
                `${RogueConfidenceArtist.name}-big-finish`, "Big finish", bigFinishHtml, RogueConfidenceArtist.title, bigFinishAttackInfo);
            bigFinish.useInfo = { reset: "short-rest", uses: 1};
            tempFeatures.push(bigFinish);
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = RogueConfidenceArtist.name;
            feature.cardSource = RogueConfidenceArtist.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }
}
