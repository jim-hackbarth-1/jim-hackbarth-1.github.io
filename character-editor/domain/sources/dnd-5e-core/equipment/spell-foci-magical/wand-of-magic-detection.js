
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class WandOfMagicDetection {

    static get name() { return "wand-of-magic-detection"; }
    static get title() { return "Wand of Magic Detection"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(WandOfMagicDetection, WandOfMagicDetection.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: WandOfMagicDetection.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" }
        ];
    }

    static get displayProperties() {
        return ["Common"];
    }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = WandOfMagicDetection.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const wandOfMagicDetection = character.getFeatureCard(WandOfMagicDetection.name, WandOfMagicDetection.title, WandOfMagicDetection.#content);
            wandOfMagicDetection.useInfo = { reset: "next-dawn", uses: 3 };
            tempFeatures.push(wandOfMagicDetection);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = WandOfMagicDetection.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("detect-magic");
        }
    }

    static #content = `
        <p>
            This wand has 3 charges. While holding it, you can expend 1 charge as an action to cast the Detect Magic spell from it. The wand regains 1d3 expended charges daily at dawn.
        </p>
    `;

}
