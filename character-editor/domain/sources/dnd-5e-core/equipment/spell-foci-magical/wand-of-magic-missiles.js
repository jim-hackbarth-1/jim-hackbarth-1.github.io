
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class WandOfMagicMissiles {

    static get name() { return "wand-of-magic-missiles"; }
    static get title() { return "Wand of Magic Missiles"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(WandOfMagicMissiles, WandOfMagicMissiles.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: WandOfMagicMissiles.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" }
        ];
    }

    static get displayProperties() {
        return ["Uncommon"];
    }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = WandOfMagicMissiles.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const wandOfMagicMissiles = character.getFeatureCard(WandOfMagicMissiles.name, WandOfMagicMissiles.title, WandOfMagicMissiles.#content);
            wandOfMagicMissiles.useInfo = { reset: "next-dawn", uses: 7 };
            tempFeatures.push(wandOfMagicMissiles);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = WandOfMagicMissiles.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("magic-missile");
        }
    }

    static #content = `
        <p>
            This wand has 7 charges. While holding it, you can use an action to expend 1 or more of its charges to cast the Magic Missile from it. For 1 charge, you cast the 1st-level version of the spell. You can increases the spell slot level by one for each additional charge you expend.
        </p>
        <p>
            The wand regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into ashes and is destroyed.
        </p>
    `;

}
