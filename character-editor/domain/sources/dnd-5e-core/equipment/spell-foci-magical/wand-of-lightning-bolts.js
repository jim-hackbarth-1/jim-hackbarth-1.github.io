
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class WandOfLightningBolts {

    static get name() { return "wand-of-lightning-bolts"; }
    static get title() { return "Wand of Lightning Bolts"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(WandOfLightningBolts, WandOfLightningBolts.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: WandOfLightningBolts.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" },
            { name: "attunement" }
        ];
    }

    static get displayProperties() {
        return ["Rare", "Requires attunement by a spellcaster"];
    }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = WandOfLightningBolts.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const wandOfLightningBolts = character.getFeatureCard(WandOfLightningBolts.name, WandOfLightningBolts.title, WandOfLightningBolts.#content);
            wandOfLightningBolts.useInfo = { reset: "next-dawn", uses: 7 };
            tempFeatures.push(wandOfLightningBolts);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = WandOfLightningBolts.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("lightning-bolt");
        }
    }

    static #content = `
        <p>
            This wand has 7 charges. While holding it, you can use an action to expend 1 or more of its charges to cast the Lightning Bolt (save DC 15) from it. For 1 charge, you cast the 3rd-level version of the spell. You can increase the spell slot level by one for each additional charge you expend.
        </p>
        <p>
            The wand regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into ashes and is destroyed.
        </p>
    `;

}
