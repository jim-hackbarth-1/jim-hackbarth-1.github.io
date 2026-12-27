
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class WandOfWonder {

    static get name() { return "wand-of-wonder"; }
    static get title() { return "Wand of Wonder"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(WandOfWonder, WandOfWonder.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: WandOfWonder.title },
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
        item.properties = WandOfWonder.properties;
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
                    This wand has 7 charges. While holding it, you can use an action to expend 1 of its charges and choose a target within 120 feet of you.
                </p>
                <p>
                    (Additional details under Supplemental Materials.)
                </p>
            `;
            const wandOfWonder = character.getFeatureCard(WandOfWonder.name, WandOfWonder.title, content);
            wandOfWonder.useInfo = { reset: "next-dawn", uses: 7 };
            tempFeatures.push(wandOfWonder);

            const supplement = character.getFeatureCard(WandOfWonder.name, WandOfWonder.title, WandOfWonder.#content);
            supplement.isSupplement = true;
            tempFeatures.push(supplement);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = WandOfWonder.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("faerie-fire");
            spells.push("gust-of-wind");
            spells.push("detect-thoughts");
            spells.push("stinking-cloud");
            spells.push("lightning-bolt");
            spells.push("enlarge-reduce");
            spells.push("darkness");
            spells.push("fireball");
            spells.push("invisibility");
            spells.push("slow");
        }
    }

    static #content = `
        <p>
            This wand has 7 charges. While holding it, you can use an action to expend 1 of its charges and choose a target within 120 feet of you. The target can be a creature, an object, or a point in space. Roll d100 and consult the following table to discover what happens.
        </p>
        <p>
            If the effect causes you to cast a spell from the wand, the spell's save DC is 15. If the spell normally has a range expressed in feet, its range becomes 120 feet if it isn't already.
        </p>
        <p>
            If an effect covers an area, you must center the spell on and include the target. If an effect has multiple possible subjects, the DM randomly determines which ones are affected.
        </p>
        <p>
            The wand regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into dust and is destroyed.
            <div style="display:flex;gap:10px;font-family: Calibri, sans-serif;">
                <div style="flex:1;">
                    <table>
                        <caption>Wand of Wonder Effects</caption>
                        <tr>
                            <th>d100</th>
                            <th>Effect</th>
                        </tr>
                        <tr>
                            <td class="no-wrap">01-05</td>
                            <td>You cast Slow.</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">06-10</td>
                            <td>You cast Faerie Fire.</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">11-15</td>
                            <td>You are stunned until the start of your next turn, believing something awesome just happened.</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">16-20</td>
                            <td>You cast Gust of Wind.</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">21-25</td>
                            <td>You cast Detect Thoughts on the target you chose. If you didn't target a creature, you instead take 1d6 psychic damage.</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">26-30</td>
                            <td>You cast Stinking Cloud.</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">31-33</td>
                            <td>Heavy rain falls in a 60-foot radius centered on the target. The area becomes lightly obscured. The rain falls until the start of your next turn.</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">34-36</td>
                            <td>An animal appears in the unoccupied space nearest the target. The animal isn't under your control and acts as it normally would. Roll a d100 to determine which animal appears. On a 01-25, a rhinoceros appears; on a 26-50, an elephant appears; and on a 51-100, a rat appears. See the Monster Manual for the animal's statistics.</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">37-46</td>
                            <td>You cast Lightning Bolt.</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">47-49</td>
                            <td>A cloud of 600 oversized butterflies fills a 30-foot radius centered on the target. The area becomes heavily obscured. The butterflies remain for 10 minutes.</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">50-53</td>
                            <td>You enlarge the target as if you had cast Enlarge/Reduce. If the target can't be affected by that spell or if you didn't target a creature, you become the target.</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">54-58</td>
                            <td>You cast Darkness.</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">59-62</td>
                            <td>Grass grows on the ground in a 60-foot radius centered on the target. If grass is already there, it grows to ten times its normal size and remains overgrown for 1 minute.</td>
                        </tr>
                    </table>
                </div>
                <div style="flex:1;">
                    <table>
                        <caption>Wand of Wonder Effects (continued)</caption>
                        <tr>
                            <th>d100</th>
                            <th>Effect</th>
                        </tr>
                        <tr>
                            <td class="no-wrap">63-65</td>
                            <td>An object of the DM's choice disappears into the Ethereal Plane. The object must be neither worn nor carried, within 120 feet of the target, and no larger than 10 feet in any dimension.</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">66-69</td>
                            <td>You shrink yourself as if you had cast Enlarge/Reduce on yourself.</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">70-79</td>
                            <td>You cast Fireball.</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">80-84</td>
                            <td>You cast Invisibility on yourself.</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">85-87</td>
                            <td>Leaves grow from the target. If you chose a point in space as the target, leaves sprout from the creature nearest to that point. Unless they are picked off, the leaves turn brown and fall off after 24 hours.</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">88-90</td>
                            <td>A stream of 1 d4 x 10 gems, each worth 1 gp, shoots from the wand 's tip in a line 30 feet long and 5 feet wide. Each gem deals 1 bludgeoning damage, and the total damage of the gems is divided equally among all creatures in the line .</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">91-95</td>
                            <td>A burst of colorful shimmering light extends from you in a 30-ft radius. You and each creature in the area must succeed on a DC 15 Constitution saving throw or become blinded for 1 minute. A creature can repeat the saving throw at the end of each of its turns, ending the effect on itself on a success.</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">96-97</td>
                            <td>The target's skin turns bright blue for 1d10 days. If you chose a point in space, the creature nearest to that point is affected .</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">98-00</td>
                            <td>If you targeted a creature, it must make a DC 15 Constitution saving throw. If you didn't target a creature, you become the target and must make the saving throw. If the saving throw fails by 5 or more, the target is instantly petrified. On any other failed save, the target is restrained and begins to turn to stone. While restrained in this way, the target must repeat the saving throw at the end of its next turn , becoming petrified on a failure or ending the effect on a success. The petrification lasts until the target is freed by the Greater Restoration spell or similar magic.</td>
                        </tr>
                    </table>
                </div>
            </div>
        </p>
    `;

}
