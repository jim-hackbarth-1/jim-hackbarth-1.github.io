
export class SorcererDraconicBloodline {

    static get name() {
        return "sorcerer-draconic-bloodline";
    }

    static get title() {
        return "Draconic Bloodline";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/sorcerer-draconic-bloodline.html";
    }

    static get className() {
        return "sorcerer";
    }

    static getSelections(character, classIndex) {
        const selections = [];
        const level = Number(character.classes.find(c => c.value == "sorcerer").level);
        if (level >= 1) {
            selections.push(character.getSelection(
                character.selections, `${SorcererDraconicBloodline.name}-draconic-ancestry`, "Draconic Ancestry", 1))
        }
        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        let options = [];
        if (selectionName == `${SorcererDraconicBloodline.name}-draconic-ancestry`) {
            const ancestries = [...SorcererDraconicBloodline.#draconicAncestries];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(
                ancestries, selectedValues, [], "Draconic Ancestry (choose 1) ...", false);
        }
        return options;
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const modifiers = [];
        const level = Number(character.classes.find(c => c.value == "sorcerer").level);
        const armorTypes = ["light-armor", "medium-armor", "heavy-armor"];
        const hasArmor = character.equipment.some(e =>
            e.isEquipped
            && e.properties
            && e.properties.some(p => p.name == "armor-type" && armorTypes.includes(p.value)));
        modifiers.push({
            name: `${SorcererDraconicBloodline.name}-language-draconic`,
            title: "Language",
            value: { value: "draconic", text: "Draconic" },
            target: "language"
        });
        modifiers.push({
            name: `${SorcererDraconicBloodline.name}-hit-point-modifier`,
            target: "hit-points",
            value: level,
            title: SorcererDraconicBloodline.title,
        }) 
        if (!hasArmor) {
            modifiers.push({
                name: `${SorcererDraconicBloodline.name}-armor-class-modifier`,
                title: "Draconic resilience",
                value: 3,
                target: "armor-class"
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `subClass-${classIndex}`;
                modifier.sourcePropertyValue = SorcererDraconicBloodline.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "sorcerer").level);
        const draconicAncestry = SorcererDraconicBloodline.#getDraconicAncestry(character);
        const charismaModifier = Number(character.getAbilityScoreModifier("charisma"));

        // Draconic Ancestry
        if (level >= 1) {
            const draconicAncestryHtml = `
                <p>
                    Whenever you make a Charisma check when interacting with dragons, your proficiency bonus is doubled if it applies to the check.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${SorcererDraconicBloodline.name}-draconic-ancestry`, "Draconic Ancestry", draconicAncestryHtml));
        }

        // Elemental Affinity   
        if (level >= 6 && draconicAncestry) {
            
            const elementalAffinityHtml = `
                <p>
                    When you cast a spell that deals ${draconicAncestry.damageType} damage, you add ${charismaModifier} to one damage roll of that spell. At the same time, you can spend 1 sorcery point to gain resistance to ${draconicAncestry.damageType} damage for 1 hour.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${SorcererDraconicBloodline.name}-elemental-affinity`, "Elemental Affinity", elementalAffinityHtml));
        }

        // Dragon Wings
        if (level >= 14) {
            const dragonWingsHtml = `
                <p>
                    You gain the ability to sprout a pair of dragon wings from your back, gaining a flying speed equal to your current speed. You can create these wings as a bonus action on your turn. They last until you dismiss them as a bonus action on your turn.
                </p>
                <p>
                    You can’t manifest your wings while wearing armor unless the armor is made to accommodate them, and clothing not made to accommodate your wings might be destroyed when you manifest them.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${SorcererDraconicBloodline.name}-dragon-wings`, "Dragon Wings", dragonWingsHtml));
        }

        // Draconic Presence
        if (level >= 18) {
            const draconicPresenceHtml = `
                <p>
                    You can channel the dread presence of your dragon ancestor, causing those around you to become awestruck or frightened. As an action, you can spend 5 sorcery points to draw on this power and exude an aura of awe or fear (your choice) to a distance of 60 feet. For 1 minute or until you lose your concentration (as if you were casting a concentration spell), each hostile creature that starts its turn in this aura must succeed on a Wisdom saving throw or be charmed (if you chose awe) or frightened (if you chose fear) until the aura ends. A creature that succeeds on this saving throw is immune to your aura for 24 hours.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${SorcererDraconicBloodline.name}-draconic-presence`, "Draconic Presence", draconicPresenceHtml));
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = SorcererDraconicBloodline.name;
            feature.cardSource = SorcererDraconicBloodline.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {
        
    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }

    static #draconicAncestries = [
        { name: "black", title: "Black", damageType: "acid" },
        { name: "blue", title: "Blue", damageType: "lightning" },
        { name: "brass", title: "Brass", damageType: "fire" },
        { name: "bronze", title: "Bronze", damageType: "lightning" },
        { name: "copper", title: "Copper", damageType: "acid" },
        { name: "gold", title: "Gold", damageType: "fire" },
        { name: "green", title: "Green", damageType: "poison" },
        { name: "red", title: "Red", damageType: "fire" },
        { name: "silver", title: "Silver", damageType: "cold" },
        { name: "white", title: "White", damageType: "cold" }
    ];

    static #getDraconicAncestry(character) {
        const draconicAncestries = character.selections.find(
            s => s.name == `${SorcererDraconicBloodline.name}-draconic-ancestry`)?.values ?? [];
        if (draconicAncestries.length > 0) {
            return SorcererDraconicBloodline.#draconicAncestries.find(da => da.name == draconicAncestries[0].value);
        }
        return null;
    }
}
