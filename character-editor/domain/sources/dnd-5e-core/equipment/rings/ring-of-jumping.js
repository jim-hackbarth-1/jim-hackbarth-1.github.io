
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class RingOfJumping {

    static get name() { return "ring-of-jumping"; }
    static get title() { return "Ring of Jumping"; }
    static get category() { return "rings"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(RingOfJumping, RingOfJumping.#content); }
    static get properties() { return [{ name: "attunement" }]; }
    static get displayProperties() { return ["Uncommon", "Requires attunement"]; }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = RingOfJumping.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            tempFeatures.push(character.getFeatureCard(RingOfJumping.name, RingOfJumping.title, RingOfJumping.#content));
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = RingOfJumping.name;
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const item = character.equipment[inventoryIndex];
        if (item.isEquipped) {
            spells.push("jump");
        }
    }

    static #content = `
        <p>
            While wearing this ring, you can cast the Jump spell from it as a bonus action at will, but can target only yourself when you do so.
        </p>
    `;

}
