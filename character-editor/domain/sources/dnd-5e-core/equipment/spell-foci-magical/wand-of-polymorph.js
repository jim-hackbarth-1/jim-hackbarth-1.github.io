
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class WandOfPolymorph {

    static get name() { return "wand-of-polymorph"; }
    static get title() { return "Wand of Polymorph"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(WandOfPolymorph, WandOfPolymorph.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: WandOfPolymorph.title },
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
        item.properties = WandOfPolymorph.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const wandOfPolymorph = character.getFeatureCard(WandOfPolymorph.name, WandOfPolymorph.title, WandOfPolymorph.#content);
            wandOfPolymorph.useInfo = { reset: "next-dawn", uses: 7 };
            tempFeatures.push(wandOfPolymorph);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = WandOfPolymorph.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("polymorph");
        }
    }

    static #content = `
        <p>
            This wand has 7 charges. While holding it, you can use an action to expend 1 of its charges to cast the Polymorph spell (save DC 15) from it.
        </p>
        <p>
            The wand regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into ashes and is destroyed.
        </p>
    `;

}
