
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class RingOfProtection {

    static get name() { return "ring-of-protection"; }
    static get title() { return "Ring of Protection"; }
    static get category() { return "rings"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(RingOfProtection, RingOfProtection.#content); }
    static get properties() { return [{ name: "attunement" }]; }
    static get displayProperties() { return ["Rare", "Requires attunement"]; }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = RingOfProtection.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {
        const modifiers = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            modifiers.push({
                name: `${RingOfProtection.name}-inventory-index-${inventoryIndex}-armor-class`,
                target: "armor-class",
                value: 1,
                title: RingOfProtection.title
            });
            modifiers.push({
                name: `${RingOfProtection.name}-inventory-index-${inventoryIndex}-saving-throw-strength`,
                target: "saving-throw:strength",
                value: 1,
                title: RingOfProtection.title
            });
            modifiers.push({
                name: `${RingOfProtection.name}-inventory-index-${inventoryIndex}-saving-throw-intelligence`,
                target: "saving-throw:intelligence",
                value: 1,
                title: RingOfProtection.title
            });
            modifiers.push({
                name: `${RingOfProtection.name}-inventory-index-${inventoryIndex}-saving-throw-wisdom`,
                target: "saving-throw:wisdom",
                value: 1,
                title: RingOfProtection.title
            });
            modifiers.push({
                name: `${RingOfProtection.name}-inventory-index-${inventoryIndex}-saving-throw-dexterity`,
                target: "saving-throw:dexterity",
                value: 1,
                title: RingOfProtection.title
            });
            modifiers.push({
                name: `${RingOfProtection.name}-inventory-index-${inventoryIndex}-saving-throw-constitution`,
                target: "saving-throw:constitution",
                value: 1,
                title: RingOfProtection.title
            });
            modifiers.push({
                name: `${RingOfProtection.name}-inventory-index-${inventoryIndex}-saving-throw-charisma`,
                target: "saving-throw:charisma",
                value: 1,
                title: RingOfProtection.title
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `equipment-${inventoryIndex}`;
                modifier.sourcePropertyValue = RingOfProtection.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            tempFeatures.push(character.getFeatureCard(RingOfProtection.name, RingOfProtection.title, RingOfProtection.#content));
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = RingOfProtection.name;
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {

    }

    static #content = `
        <p>
            You gain a +1 bonus to AC and saving throws while wearing this ring.
        </p>
    `;

}
