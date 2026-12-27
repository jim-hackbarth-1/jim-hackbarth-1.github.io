
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class WandOfFear {

    static get name() { return "wand-of-fear"; }
    static get title() { return "Wand of Fear"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(WandOfFear, WandOfFear.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: WandOfFear.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" },
            { name: "attunement" }
        ];
    }

    static get displayProperties() {
        return ["Rare", "Requires attunement"];
    }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = WandOfFear.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const content = `
                <p>
                    This wand has 7 charges and regains 1d6 + 1 expended charges daily at dawn.
                </p>
                <p>
                    (Additional details under Supplemental Materials.)
                </p>
            `;
            const wandOfFear = character.getFeatureCard(WandOfFear.name, WandOfFear.title, content);
            wandOfFear.useInfo = { reset: "next-dawn", uses: 7 };
            tempFeatures.push(wandOfFear);

            const supplement = character.getFeatureCard(WandOfFear.name, WandOfFear.title, WandOfFear.#content);
            supplement.isSupplement = true;
            tempFeatures.push(supplement);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = WandOfFear.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("command");
        }
    }

    static #content = `
        <p>
            This wand has 7 charges for the following properties. It regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into ashes and is destroyed.
        </p>
        <p>
            <b>Command.</b> While holding the wand, you can use an action to expend 1 charge and command another creature to flee or grovel, as with the Command spell (save DC 15).
        </p>
        <p>
            <b>Cone of Fear.</b> While holding the wand, you can use an action to expend 2 charges, causing the wand's tip to emit a 60-foot cone of amber light. Each creature in the cone must succeed on a DC 15 Wisdom saving throw or become frightened of you for 1 minute. While it is frightened in this way, a creature must spend its turns trying to move as far away from you as it can, and it can't willingly move to a space within 30 feet of you. It also can't take reactions. For its action, it can use only the Dash action or try to escape from an effect that prevents it from moving. If it has nowhere it can move, the creature can use the Dodge action. At the end of each of its turns, a creature can repeat the saving throw, ending the effect on itself on a success.
        </p>
    `;

}
