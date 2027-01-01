
export class WarlockTheAncestors {

    static get name() {
        return "warlock-the-ancestors";
    }

    static get title() {
        return "The Ancestors";
    }

    static get htmlPath() {
        return "lands-of-aedun/sub-classes/warlock-the-ancestors.html";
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
            name: `${WarlockTheAncestors.name}-expanded-spell-list`,
            title: "Expanded spell list",
            value: "alarm,tensers-floating-disk,knock,rope-trick,leomunds-tiny-hut,spirit-guardians,mordenkainens-faithful-hound,mordenkainens-private-sanctum,animate-objects,wall-of-force",
            target: "expanded-spell-list"
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `subClass-${classIndex}`;
                modifier.sourcePropertyValue = WarlockTheAncestors.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "warlock").level);

        // Watchful ancestors
        if (level >= 1) {
            const watchfulAncestorsHtml = `
                <p>
                    You may call upon your ancestor’s watchful spirits for help.  As an action, all unallied creatures within 20 feet of you must make a Dexterity saving throw against your warlock spell DC.  Creatures that fail their saving throws are knocked prone and grappled until the end of your next turn.  This feature may be used once between short or long rests.
                </p>
            `;
            const watchfulAncestorsAttackInfo = character.getAttackInfo({ target: "dc", attackAbility: "charisma", saveAbility: "dexterity" });
            const watchfulAncestors = character.getFeatureCard(
                `${WarlockTheAncestors.name}-watchful-ancestors`, "Watchful ancestors", watchfulAncestorsHtml, WarlockTheAncestors.title, watchfulAncestorsAttackInfo);
            watchfulAncestors.useInfo = { reset: "short-rest", uses: 1 };
            tempFeatures.push(watchfulAncestors);
        }

        // Spirit door
        if (level >= 6) {
            const spiritDoorHtml = `
                <p>
                    You may call upon your ancestor spirits to move through physical obstacles by opening a temporary path through the spirit realm.  Once per long rest you may cast the Passwall spell.
                </p>
            `;
            const spiritDoor = character.getFeatureCard(`${WarlockTheAncestors.name}-spirit-door`, "Spirit door", spiritDoorHtml);
            spiritDoor.useInfo = { reset: "long-rest", uses: 1 };
            tempFeatures.push(spiritDoor);
        }

        // Passage through the spirit realm
        if (level >= 10) {
            const passageThroughTheSpiritRealmHtml = `
                <p>
                    Your ancestor’s abilities to transport you through the spirit realm has grown more powerful.  Once per long rest you may cast the Arcane Gate spell.  The far end of the portal opened by use of this spell may not be further than 500 feet away, but it may open into the corresponding location in the Feywild or Shadowfell if desired.
                </p>
            `;
            const passageThroughTheSpiritRealm = character.getFeatureCard(
                `${WarlockTheAncestors.name}-passage-through-the-spirit-realm`, "Passage through the spirit realm", passageThroughTheSpiritRealmHtml);
            passageThroughTheSpiritRealm.useInfo = { reset: "long-rest", uses: 1 };
            tempFeatures.push(passageThroughTheSpiritRealm);
        }

        // Awaken the elder spirit
        if (level >= 14) {
            const awakenTheElderSpiritHtml = `
                <p>
                    You gain the ability to awaken a powerful elder spirit that was long ago bonded to your family. Once per long rest, you may cast the Planar Ally spell.
                </p>
            `;
            const awakenTheElderSpirit = character.getFeatureCard(
                `${WarlockTheAncestors.name}-awaken-the-elder-spirit`, "Awaken the elder spirit", awakenTheElderSpiritHtml);
            awakenTheElderSpirit.useInfo = { reset: "long-rest", uses: 1 };
            tempFeatures.push(awakenTheElderSpirit);
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = WarlockTheAncestors.name;
            feature.cardSource = WarlockTheAncestors.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {
        const level = Number(character.classes.find(c => c.value == "warlock").level);
        if (level >= 6) {
            spells.push("passwall");
        }
        if (level >= 10) {
            spells.push("arcane-gate");
        }
        if (level >= 14) {
            spells.push("planar-ally");
        }
    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }

}
