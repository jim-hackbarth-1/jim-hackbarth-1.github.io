
export class WarlockTheArchfey {

    static get name() {
        return "warlock-the-archfey";
    }

    static get title() {
        return "The Archfey";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/warlock-the-archfey.html";
    }

    static get className() {
        return "warlock";
    }

    static getSelections(character, classIndex) {
        return [];
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const modifiers = [];
        modifiers.push({
            name: `${WarlockTheArchfey.name}-expanded-spell-list`,
            title: "Expanded spell list",
            value: "faerie-fire,sleep,calm-emotions,phantasmal-force,blink,plant-growth,dominate-beast,greater-invisibility,dominate-person,seeming",
            target: "expanded-spell-list"
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `subClass-${classIndex}`;
                modifier.sourcePropertyValue = WarlockTheArchfey.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "warlock").level);
        const charismaModifier = Number(character.getAbilityScoreModifier("charisma"));
        let modifier = level + charismaModifier;
        if (modifier < 1) {
            modifier = 1;
        }

        // Fey Presence
        if (level >= 1) {
            const feyPresenceHtml = `
                <p>
                    Your patron bestows upon you the ability to project the beguiling and fearsome presence of the fey. As an action, you can cause each creature in a 10-foot cube originating from you to make a Wisdom saving throw against your warlock spell save DC. The creatures that fail their saving throws are all charmed or frightened by you (your choice) until the end of your next turn.
                </p>
                <p>
                    Once you use this feature, you can't use it again until you finish a short or long rest.
                </p>
            `;
            const feyPresenceAttackInfo = character.getAttackInfo({ target: "dc", attackAbility: "charisma", saveAbility: "wisdom" });
            const feyPresence = character.getFeatureCard(
                `${WarlockTheArchfey.name}-fey-presence`, "Fey Presence", feyPresenceHtml, WarlockTheArchfey.title, feyPresenceAttackInfo);
            feyPresence.useInfo = { reset: "short-rest", uses: 1 };
            tempFeatures.push(feyPresence);
        }

        // Misty Escape
        if (level >= 6) {
            const mistyEscapeHtml = `
                <p>
                    You can vanish in a puff of mist in response to harm. When you take damage, you can use your reaction to turn invisible and teleport up to 60 feet to an unoccupied space you can see. You remain invisible until the start of your next turn or until you attack or cast a spell.
                </p>
                <p>
                    Once you use this feature, you can't use it again until you finish a short or long rest.
                </p>
            `;
            const mistyEscape = character.getFeatureCard(
                `${WarlockTheArchfey.name}-misty-escape`, "Misty Escape", mistyEscapeHtml);
            mistyEscape.useInfo = { reset: "short-rest", uses: 1 };
            tempFeatures.push(mistyEscape);
        }

        // Beguiling Defenses
        if (level >= 10) {
            const beguilingDefensesHtml = `
                <p>
                    Your patron teaches you how to turn the mind-affecting magic of your enemies against them. You are immune to being charmed, and when another creature attempts to charm you, you can use your reaction to attempt to turn the charm back on that creature. The creature must succeed on a Wisdom saving throw against your warlock spell save DC or be charmed by you for 1 minute or until the creature takes any damage.
                </p>
            `;
            const beguilingDefensesAttackInfo = character.getAttackInfo({ target: "dc", attackAbility: "charisma", saveAbility: "wisdom" });
            tempFeatures.push(character.getFeatureCard(
                `${WarlockTheArchfey.name}-beguiling-defenses`, "Beguiling Defenses", beguilingDefensesHtml, WarlockTheArchfey.title, beguilingDefensesAttackInfo));
        }

        // Dark Delirium
        if (level >= 14) {
            const darkDeliriumHtml = `
                <p>
                    You can plunge a creature into an illusory realm. As an action, choose a creature that you can see within 60 feet of you. It must make a Wisdom saving throw against your warlock spell save DC. On a failed save, it is charmed or frightened by you (your choice) for 1 minute or until your concentration is broken (as if you are concentrating on a spell). This effect ends early if the creature takes any damage.
                </p>
                <p>
                    Until this illusion ends, the creature thinks it is lost in a misty realm, the appearance of which you choose. The creature can see and hear only itself, you, and the illusion.
                </p>
                <p>
                    You must finish a short or long rest before you can use this feature again.
                </p>
            `;
            const darkDeliriumAttackInfo = character.getAttackInfo({ target: "dc", attackAbility: "charisma", saveAbility: "wisdom" });
            const darkDelirium = character.getFeatureCard(
                `${WarlockTheArchfey.name}-dark-delirium`, "Dark Delirium", darkDeliriumHtml, WarlockTheArchfey.title, darkDeliriumAttackInfo);
            darkDelirium.useInfo = { reset: "short-rest", uses: 1 };
            tempFeatures.push(darkDelirium);
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = WarlockTheArchfey.name;
            feature.cardSource = WarlockTheArchfey.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }
}
