
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class GlamouredStuddedLeather {

    static get name() { return "glamoured-studded-leather"; }
    static get title() { return "Glamoured Studded Leather"; }
    static get category() { return "armor-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(GlamouredStuddedLeather, GlamouredStuddedLeather.#content); }
    static get armorType() { return "medium-armor"; }

    static get properties() {
        return [
            { name: "is-armor" },
            { name: "armor-name", value: GlamouredStuddedLeather.name },
            { name: "armor-title", value: GlamouredStuddedLeather.title },
            { name: "armor-type", value: "light-armor" },
            { name: "ac-modifier", value: "3" }
        ];
    }

    static get displayProperties() {
        return ["Rare"];
    }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = GlamouredStuddedLeather.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {
        const modifiers = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            modifiers.push({
                name: `${GlamouredStuddedLeather.name}-inventory-index-${inventoryIndex}-ac-modifier`,
                target: "armor-class",
                value: 3,
                title: GlamouredStuddedLeather.title
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `equipment-${inventoryIndex}`;
                modifier.sourcePropertyValue = GlamouredStuddedLeather.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            tempFeatures.push(character.getFeatureCard(
                `equipment-${inventoryIndex}-${GlamouredStuddedLeather.name}`, GlamouredStuddedLeather.title, GlamouredStuddedLeather.#content));
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = GlamouredStuddedLeather.name;
            feature.cardSource = "Equipment";
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {

    }

    static #content = `
        <p>
            While wearing this armor, you gain a +1 bonus to AC. You can also use a bonus action to speak the armor's command word and cause the armor to assume the appearance of a normal set of clothing or some other kind of armor. You decide what it looks like, including color, style, and accessories, but the armor retains its normal bulk and weight. The illusory appearance last until you use this property again or remove the armor.
        </p>
    `;

}
