
export class RangerBeastMaster {

    static get name() {
        return "ranger-beast-master";
    }

    static get title() {
        return "Beast Master";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/ranger-beast-master.html";
    }

    static get className() {
        return "ranger";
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
        const level = Number(character.classes.find(c => c.value == "ranger").level);

        // Ranger's Companion
        if (level >= 3) {
            const rangersCompanionHtml = `
                <p>
                    You gain a beast companion that accompanies you on your adventures and is trained to fight alongside you.
                </p>
                <p>
                    (Additional details under Supplemental Materials.)
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${RangerBeastMaster.name}-rangers-companion`, "Ranger's Companion", rangersCompanionHtml));
            const rangersCompanionSupplementHtml = `
                <p>
                    You gain a beast companion that accompanies you on your adventures and is trained to fight alongside you. Choose a beast that is no larger than Medium and that has a challenge rating of 1/4 or lower (Player's Handbook Appendix D presents statistics for the hawk, mastiff, and panther as examples). Add your proficiency bonus to the beast’s AC, attack rolls, and damage rolls, as well as to any saving throws and skills it is proficient in. Its hit point maximum equals its normal maximum or four times your ranger level, whichever is higher. Like any creature, the beast can spend Hit Dice during a short rest.
                </p>
                <p>
                    The beast obeys your commands as best as it can. It takes its turn on your initiative. On your turn, you can verbally command the beast where to move (no action required by you). You can use your action to verbally command it to take the Attack, Dash, Disengage, or Help action. If you don’t issue a command, the beast takes the Dodge action. Once you have the Extra Attack feature, you can make one weapon attack yourself when you command the beast to take the Attack action. While traveling through your favored terrain with only the beast, you can move stealthily at a normal pace.
                </p>
                <p>
                    If you are incapacitated or absent, the beast acts on its own, focusing on protecting you and itself. The beast never requires your command to use its reaction, such as when making an opportunity attack.
                </p>
                <p>
                    If the beast dies, you can obtain another one by spending 8 hours magically bonding with another beast that isn’t hostile to you, either the same type of beast as before or a different one.
                </p>
            `;
            const rangersCompanionSupplement = character.getFeatureCard(
                `${RangerBeastMaster.name}-rangers-companion-supplement`, "Ranger's Companion", rangersCompanionSupplementHtml);
            rangersCompanionSupplement.isSupplement = true;
            tempFeatures.push(rangersCompanionSupplement);
        }

        // Exceptional Training
        if (level >= 7) {
            const exceptionalTrainingHtml = `
                <p>
                    On any of your turns when your beast companion doesn’t attack, you can use a bonus action to command the beast to take the Dash, Disengage, or Help action on its turn. In addition, the beast’s attacks now count as magical for the purpose of overcoming resistance and immunity to nonmagical attacks and damage.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${RangerBeastMaster.name}-exceptional-training`, "Exceptional Training", exceptionalTrainingHtml));
        }

        // Bestial Fury
        if (level >= 11) {
            const bestialFuryHtml = `
                <p>
                    When you command your beast companion to take the Attack action, the beast can make two attacks, or it can take the Multiattack action if it has that action.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${RangerBeastMaster.name}-bestial-fury`, "Bestial Fury", bestialFuryHtml));
        }

        // Share Spells
        if (level >= 15) {
            const shareSpellsHtml = `
                <p>
                    When you cast a spell targeting yourself, you can also affect your beast companion with the spell if the beast is within 30 feet of you.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${RangerBeastMaster.name}-share-spells`, "Share Spells", shareSpellsHtml));
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = RangerBeastMaster.name;
            feature.cardSource = RangerBeastMaster.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }
}
