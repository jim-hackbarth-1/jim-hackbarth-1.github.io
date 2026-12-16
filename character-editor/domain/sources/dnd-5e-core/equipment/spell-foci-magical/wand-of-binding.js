
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class WandOfBinding {

    static get name() { return "wand-of-binding"; }
    static get title() { return "Wand of Binding"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(WandOfBinding, WandOfBinding.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: WandOfBinding.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" },
            { name: "attunement" }
        ];
    }

    static get displayProperties() {
        return ["Very rare", "Requires attunement by a spellcaster"];
    }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = WandOfBinding.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const wandOfBinding = character.getFeatureCard(WandOfBinding.name, WandOfBinding.title, WandOfBinding.#content);
            wandOfBinding.useInfo = { reset: "next-dawn", uses: 7 };
            tempFeatures.push(wandOfBinding);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = WandOfBinding.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("hold-monster");
            spells.push("hold-person");
        }
    }

    static #content = `
        <p>
            This wand has 7 charges for the following properties. It regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into ashes and is destroyed.
        </p>
        <p>
            <b>Spells.</b> While holding the wand, you can use an action to expend some of its charges to cast one of the following spells (save DC 17): Hold Monster (5 charges) or Hold Person (2 charges).
        </p>
        <p>
            <b>Assisted Escape.</b> While holding the wand, you can use your reaction to expend 1 charge and gain advantage on a saving throw you make to avoid being paralyzed or restrained, or you can expend 1 charge and gain advantage on any check you make to escape a grapple.
        </p>
    `;

}
