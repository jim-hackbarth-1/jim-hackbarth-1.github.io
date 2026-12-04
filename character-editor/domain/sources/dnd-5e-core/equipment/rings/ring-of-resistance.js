
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class RingOfResistance {

    static get name() { return "ring-of-resistance"; }
    static get title() { return "Ring of Resistance"; }
    static get category() { return "rings"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(RingOfResistance, RingOfResistance.#content); }
    static get properties() { return [{ name: "attunement" }]; }
    static get displayProperties() { return ["Rare", "Requires attunement"]; }

    static getSelections(character, inventoryIndex) {
        const selections = [];
        const item = character.equipment[inventoryIndex];
        selections.push(character.getSelection(item.selections, "resistance-type", "Resistance type", 1));
        return selections;
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        let options = [];
        const item = character.equipment[inventoryIndex];
        if (selectionName == "resistance-type") {
            let resistances = [...RingOfResistance.#resistances];
            const selectedValues = item.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(
                resistances, selectedValues, [], "Resistance type (choose 1) ...");
        }
        return options;
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        let title = RingOfResistance.title;
        const selectedResistances = item.selections.find(s => s.name == "resistance-type")?.values ?? [];
        if (selectedResistances.length > 0 && selectedResistances[0].value) {
            title = `${title} (${selectedResistances[0].text})`;
        }
        item.properties = [...RingOfResistance.properties];
        item.properties.push({ name: "title", value: title });
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            let content = "";
            const item = character.equipment[inventoryIndex];
            const selectedResistances = item.selections.find(s => s.name == "resistance-type")?.values ?? [];
            let title = RingOfResistance.title;
            let name = RingOfResistance.name;
            if (selectedResistances.length > 0 && selectedResistances[0].value) {
                const resistance = selectedResistances[0].value;
                content += `
                    <p>
                        While wearing this ring, you have resistance to ${resistance} damage.
                    </p>
                `;
                title = `${RingOfResistance.title} - ${selectedResistances[0].text}`;
                name = `${RingOfResistance.name}-${resistance}`;
            }
            if (content) {
                tempFeatures.push(character.getFeatureCard(name, title, content));
            }
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = RingOfResistance.name;
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {

    }

    static #resistances = [
        { name: "acid", title: "Acid" },
        { name: "cold", title: "Cold" },
        { name: "fire", title: "Fire" },
        { name: "force", title: "Force" },
        { name: "lightning", title: "Lightning" },
        { name: "necrotic", title: "Necrotic" },
        { name: "poison", title: "Poison" },
        { name: "psychic", title: "Psychic" },
        { name: "radiant", title: "Radiant" },
        { name: "thunder", title: "Thunder" }
    ];

    static #content = `
        <p>
            You have resistance to one damage type while wearing this ring. The gem in the ring indicates the type, which the DM chooses or determines randomly.
            <table>
                <tr>
                    <td>d10</td>
                    <td>Damage Type</td>
                    <td>Gem</td>
                </tr>
                <tr>
                    <td>1</td>
                    <td>Acid</td>
                    <td>Pearl</td>
                </tr>
                <tr>
                    <td>2</td>
                    <td>Cold</td>
                    <td>Tourmaline</td>
                </tr>
                <tr>
                    <td>3</td>
                    <td>Fire</td>
                    <td>Garnet</td>
                </tr>
                <tr>
                    <td>4</td>
                    <td>Force</td>
                    <td>Sapphire</td>
                </tr>
                <tr>
                    <td>5</td>
                    <td>Lightning</td>
                    <td>Citrine</td>
                </tr>
                <tr>
                    <td>6</td>
                    <td>Necrotic</td>
                    <td>Jet</td>
                </tr>
                <tr>
                    <td>7</td>
                    <td>Poison</td>
                    <td>Amethyst</td>
                </tr>
                <tr>
                    <td>8</td>
                    <td>Psychic</td>
                    <td>Jade</td>
                </tr>
                <tr>
                    <td>9</td>
                    <td>Radiant</td>
                    <td>Topaz</td>
                </tr>
                <tr>
                    <td>10</td>
                    <td>Thunder</td>
                    <td>Spinel</td>
                </tr>
            </table>
        </p>
    `;

}
