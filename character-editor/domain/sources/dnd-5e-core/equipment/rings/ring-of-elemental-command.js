
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class RingOfElementalCommand {

    static get name() { return "ring-of-elemental-command"; }
    static get title() { return "Ring of Elemental Command"; }
    static get category() { return "rings"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(RingOfElementalCommand, RingOfElementalCommand.#content); }
    static get properties() { return [{ name: "attunement" }]; }
    static get displayProperties() { return ["Legendary", "Requires attunement"]; }

    static getSelections(character, inventoryIndex) {
        const selections = [];
        const item = character.equipment[inventoryIndex];
        selections.push(character.getSelection(item.selections, "element", "Element", 1));
        return selections;
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        let options = [];
        const item = character.equipment[inventoryIndex];
        if (selectionName == "element") {
            let elements = [...RingOfElementalCommand.#elements];
            const selectedValues = item.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(elements, selectedValues, [], "Element (choose 1) ...");
        }
        return options;
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        let title = RingOfElementalCommand.title;
        const selectedElements = item.selections.find(s => s.name == "element")?.values ?? [];
        if (selectedElements.length > 0 && selectedElements[0].value) {
            title = `${title} (${selectedElements[0].text})`;
        }
        item.properties = [...RingOfElementalCommand.properties];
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
            const selectedElements = item.selections.find(s => s.name == "element")?.values ?? [];
            let title = RingOfElementalCommand.title;
            let name = RingOfElementalCommand.name;
            if (selectedElements.length > 0 && selectedElements[0].value) {
                content = `
                    <p>
                        While wearing this ring, you have advantage on attack rolls against ${selectedElements[0].text} elementals, and they have disadvantage on attack rolls against you.
                    </p>
                    <p>
                        The ring has 5 charges. It regains 1d4 + 1 expended charges daily at dawn. Spells cast from the ring have a save DC of 17.
                    </p>
                `;
                title = `${RingOfElementalCommand.title} - ${selectedElements[0].text}`;
                name = `${RingOfElementalCommand.name}-${selectedElements[0].value}`;
                const element = selectedElements[0].value;
                if (element == "air") {
                    content += `
                        <p>
                            <b>Ring of Air Elemental Command.</b> You can expend 2 of the ring's charges to cast Dominate Monster on an air elemental. In addition, when you fall, you descend 60 feet per round and take no damage from falling. You can also speak and understand Auran.
                        </p>
                        <p>
                            If you help slay an air elemental while attuned to the ring, you gain access to the following additional properties:
                            <ul>
                                <li>You have resistance to lightning damage.</li>
                                <li>You have a flying speed equal to your walking speed and can hover.</li>
                                <li>You can cast the following spells from the ring, expending the necessary number of charges: Chain Lightning (3 charges), Gust of Wind (2 charges), or Wind Wall (1 charge).</li>
                            </ul>
                        </p>
                    `;
                }
                if (element == "earth") {
                    content += `
                        <p>
                            <b>Ring of Earth Elemental Command.</b> You can expend a 2 of the ring's charges to cast Dominate Monster on an earth elemental. In addition, you can move in difficult terrain that is composed of rubble, rocks, or dirt as if it were normal terrain. You can also speak and understand Terran.
                        </p>
                        <p>
                            If you help slay an earth elemental while attuned to the ring, you gain access to the following additional properties:
                            <ul>
                                <li>You have resistance to acid damage.</li>
                                <li>You can move through solid earth or rock as if those areas were difficult terrain. If you end your turn there, you are shunted out to the nearest occupied space you last occupied.</li>
                                <li>You can cast the following spells from the ring, expending the necessary number of charges: Stone Shape (2 charges), Stoneskin (3 charges), or Wall of Stone (3 charges).</li>
                            </ul>
                        </p>
                    `;
                }
                if (element == "fire") {
                    content += `
                        <p>
                            <b>Ring of Fire Elemental Command.</b> You can expend a 2 of the ring's charges to cast Dominate Monster on a fire elemental. In addition, you have resistance to fire damage. You can also speak and understand Ignan.
                        </p>
                        <p>
                            If you help slay a fire elemental while attuned to the ring, you gain access to the following additional properties:
                            <ul>
                                <li>You are immune to fire damage.</li>
                                <li>You can cast the following spells from the ring, expending the necessary number of charges: Burning Hands (1 charge), Fireball (2 charges), and Wall of Fire (3 charges).</li>
                            </ul>
                        </p>
                    `;
                }
                if (element == "water") {
                    content += `
                        <p>
                            Ring of Water Elemental Command. You can expend 2 of the ring's charges to cast Dominate Monster on a water elemental. In addition, you can stand on and walk across liquid surfaces as if they were solid ground. You can also speak and understand Aquan.
                        </p>
                        <p>
                            If you help slay a water elemental while attuned to the ring, you gain access to the following additional properties:
                            <ul>
                                <li>You can breathe underwater and have a swimming speed equal to your walking speed.</li>
                                <li>You can cast the following spells from the ring, expending the necessary number of charges: Create or Destroy Water (1 charge), Control Water (3 charges), Ice Storm (2 charges), or Wall of Ice (3 charges).</li>
                            </ul>
                        </p>
                    `;
                }
            }
            if (content) {
                const ringOfElementalCommand = character.getFeatureCard(name, title, content);
                ringOfElementalCommand.useInfo = { reset: "next-dawn", uses: 5 };
                tempFeatures.push(ringOfElementalCommand);
            }
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = RingOfElementalCommand.name;
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("dominate-monster");
            const item = character.equipment[inventoryIndex];
            const selectedElements = item.selections.find(s => s.name == "element")?.values ?? [];
            if (selectedElements.length > 0 && selectedElements[0].value) {
                const element = selectedElements[0].value;
                if (element == "air") {
                    spells.push("chain-lightning");
                    spells.push("gust-of-wind");
                    spells.push("wind-wall");
                }
                if (element == "earth") {
                    spells.push("stone-shape");
                    spells.push("stoneskin");
                    spells.push("wall-of-stone");
                }
                if (element == "fire") {
                    spells.push("burning-hands");
                    spells.push("fireball");
                    spells.push("wall-of-fire");
                }
                if (element == "water") {
                    spells.push("create-or-destroy-water");
                    spells.push("control-water");
                    spells.push("ice-storm");
                    spells.push("wall-of-ice");
                }
            }
        }
    }

    static #content = `
        <p>
            This ring is linked to one of the four Elemental Planes. The DM chooses or randomly determines the linked plane.
        </p>
        <p>
            While wearing this ring, you have advantage on attack rolls against elementals from the linked plane, and they have disadvantage on attack rolls against you. In addition, you have access to properties based on the linked plane.
        </p>
        <p>
            The ring has 5 charges. It regains 1d4 + 1 expended charges daily at dawn. Spells cast from the ring have a save DC of 17.
        </p>
        <p>
            <b>Ring of Air Elemental Command.</b> You can expend 2 of the ring's charges to cast Dominate Monster on an air elemental. In addition, when you fall, you descend 60 feet per round and take no damage from falling. You can also speak and understand Auran.
        </p>
        <p>
            If you help slay an air elemental while attuned to the ring, you gain access to the following additional properties:
            <ul>
                <li>You have resistance to lightning damage.</li>
                <li>You have a flying speed equal to your walking speed and can hover.</li>
                <li>You can cast the following spells from the ring, expending the necessary number of charges: Chain Lightning (3 charges), Gust of Wind (2 charges), or Wind Wall (1 charge).</li>
            </ul>
        </p>
        <p>
            <b>Ring of Earth Elemental Command.</b> You can expend a 2 of the ring's charges to cast Dominate Monster on an earth elemental. In addition, you can move in difficult terrain that is composed of rubble, rocks, or dirt as if it were normal terrain. You can also speak and understand Terran.
        </p>
        <p>
            If you help slay an earth elemental while attuned to the ring, you gain access to the following additional properties:
            <ul>
                <li>You have resistance to acid damage.</li>
                <li>You can move through solid earth or rock as if those areas were difficult terrain. If you end your turn there, you are shunted out to the nearest occupied space you last occupied.</li>
                <li>You can cast the following spells from the ring, expending the necessary number of charges: Stone Shape (2 charges), Stoneskin (3 charges), or Wall of Stone (3 charges).</li>
            </ul>
        </p>
        <p>
            <b>Ring of Fire Elemental Command.</b> You can expend 2 of the ring's charges to cast Dominate Monster on a fire elemental. In addition, you have resistance to fire damage. You can also speak and understand Ignan.
        </p>
        <p>
            If you help slay a fire elemental while attuned to the ring, you gain access to the following additional properties:
            <ul>
                <li>You are immune to fire damage.</li>
                <li>You can cast the following spells from the ring, expending the necessary number of charges: Burning Hands (1 charge), Fireball (2 charges), and Wall of Fire (3 charges).</li>
            </ul>
        </p>
        <p>
            <b>Ring of Water Elemental Command.</b> You can expend 2 of the ring's charges to cast Dominate Monster on a water elemental. In addition, you can stand on and walk across liquid surfaces as if they were solid ground. You can also speak and understand Aquan.
        </p>
        <p>
            If you help slay a water elemental while attuned to the ring, you gain access to the following additional properties:
            <ul>
                <li>You can breathe underwater and have a swimming speed equal to your walking speed.</li>
                <li>You can cast the following spells from the ring, expending the necessary number of charges: Create or Destroy Water (1 charge), Control Water (3 charges), Ice Storm (2 charges), or Wall of Ice (3 charges).</li>
            </ul>
        </p>
    `;

    static #elements = [
        { name: "air", title: "Air" },
        { name: "earth", title: "Earth" },
        { name: "fire", title: "Fire" },
        { name: "water", title: "Water" }
    ];

}
