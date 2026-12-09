
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class ScrollSpell {

    static get name() { return "scroll-spell"; }
    static get title() { return "Spell Scroll"; }
    static get category() { return "scrolls"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(ScrollSpell, ScrollSpell.#content); }
    static get properties() { return []; }
    static get displayProperties() { return ["Rarity varies"]; }

    static getSelections(character, inventoryIndex) {
        const selections = [];
        const item = character.equipment[inventoryIndex];
        selections.push(character.getSelection(item.selections, "spell", "Spell", 1, [{ name: "spells" }]));
        return selections;
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        let options = [];
        const item = character.equipment[inventoryIndex];
        if (selectionName == "spell") {
            let spells = [...sources.find(s => s.name == "spells").options];
            const selectedValues = item.selections.find(s => s.name == selectionName)?.values ?? [];
            for (const selectedValue of selectedValues) {
                if (selectedValue.value) {
                    const parts = selectedValue.value.split("xxxxx");
                    selectedValue.value = parts[0];
                } 
            }
            options = character.getSelectionOptions(spells, selectedValues, [], "Spell (choose 1) ...");
            for (const option of options) {
                if (option.value) {
                    const spell = spells.find(s => s.name == option.value);
                    option.value = `${option.value}xxxxx${spell.level}`;
                    let spellLevelLabel = `Level ${spell.level}`;
                    if (spell.level == 0) {
                        spellLevelLabel = "Cantrip";
                    }
                    option.noteText = `${spellLevelLabel} (${spell.source.title})`;
                    option.sortField = `level-${spell.level}-${spell.title}`;
                    option.hasDetail = true;
                    option.html = spell.html;
                }
            }
            options = ScrollSpell.#sortOptions(options, "sortField");
        }
        return options;
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        let title = ScrollSpell.title;
        const spells = item.selections.find(s => s.name == "spell")?.values ?? [];
        if (spells.length > 0 && spells[0].value) {
            title = `${title} (${spells[0].text})`;
        }
        item.properties = [...ScrollSpell.properties];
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
            const spells = item.selections.find(s => s.name == "spell")?.values ?? [];
            let title = ScrollSpell.title;
            let name = ScrollSpell.name;
            if (spells.length > 0 && spells[0].value) {
                const parts = spells[0].value.split("xxxxx");
                const level = Number(parts[1]);
                const dc = ScrollSpell.#getSaveDc(level);
                const bonus = ScrollSpell.#getAttackBonus(level);
                content = `
                    <p>
                        <b>Spell DC (if applicable):</b> ${dc}
                        <br/>
                        <b>Attack Bonus (if applicable):</b> ${bonus}
                    </p>
                    <p>
                        A spell scroll bears the words of a single spell, written in a mystical cipher. If the spell is on your class’s spell list, you can read the scroll and cast its spell without providing any material components. Otherwise, the scroll is unintelligible. Casting the spell by reading the scroll requires the spell’s normal casting time. Once the spell is cast, the words on the scroll fade, and it crumbles to dust. If the casting is interrupted, the scroll is not lost.
                    </p>
                    <p>
                        If the spell is on your class's spell list but of a higher level than you can normally cast, you must make an ability check using your spellcasting ability to determine whether you cast it successfully. The DC equals 10 + the spell's level. On a failed check, the spell disappears from the scroll with no other effect.
                    </p>
                    <p>
                        Once the spell is cast, the words on the scroll fade, and the scroll itself crumbles to dust.
                    <p>
                        A wizard spell on a spell scroll can be copied just as spells in spellbooks can be copied. When a spell is copied from a spell scroll, the copier must succeed on an Intelligence (Arcana) check with a DC equal to 10 + the spell's level. If the check succeeds, the spell is successfully copied. Whether the check succeeds or fails, the spell scroll is destroyed.
                    </p>
                `;
                title = `${ScrollSpell.title} - ${spells[0].text}`;
                name = `${ScrollSpell.name}-${parts[0]}`;
            }
            if (content) {
                tempFeatures.push(character.getFeatureCard(name, title, content));
            }
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = ScrollSpell.name;
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const item = character.equipment[inventoryIndex];
        if (item.isEquipped) {
            const selectedSpells = item.selections.find(s => s.name == "spell")?.values ?? [];
            for (const spell of selectedSpells) {
                if (spell.value) {
                    const parts = spell.value.split("xxxxx");
                    const name = parts[0];
                    spells.push(name);
                }
            }
        }
    }

    static #content = `
        <p>
            A spell scroll bears the words of a single spell, written in a mystical cipher. If the spell is on your class’s spell list, you can read the scroll and cast its spell without providing any material components. Otherwise, the scroll is unintelligible. Casting the spell by reading the scroll requires the spell’s normal casting time. Once the spell is cast, the words on the scroll fade, and it crumbles to dust. If the casting is interrupted, the scroll is not lost.
        </p>
        <p>
            If the spell is on your class's spell list but of a higher level than you can normally cast, you must make an ability check using your spellcasting ability to determine whether you cast it successfully. The DC equals 10 + the spell's level. On a failed check, the spell disappears from the scroll with no other effect.
        </p>
        <p>
            Once the spell is cast, the words on the scroll fade, and the scroll itself crumbles to dust.
        </p>
        <p>
            The level of the spell on the scroll determines the spell's saving throw DC and attack bonus, as well as the scroll's rarity, as shown in the Spell Scroll table.
            <table>
                <caption>Spell Scroll</caption>
                <tr>
                    <td>Spell Level</td>
                    <td>Rarity</td>
                    <td>Save DC</td>
                    <td>Attack Bonus</td>
                </tr>
                <tr>
                    <td>Cantrip</td>
                    <td>Common</td>
                    <td>13</td>
                    <td>+5</td>
                </tr>
                <tr>
                    <td>1st</td>
                    <td>Common</td>
                    <td>13</td>
                    <td>+5</td>
                </tr>
                <tr>
                    <td>2nd</td>
                    <td>Uncommon</td>
                    <td>13</td>
                    <td>5</td>
                </tr>
                <tr>
                    <td>3rd</td>
                    <td>Uncommon</td>
                    <td>15</td>
                    <td>+7</td>
                </tr>
                <tr>
                    <td>4th</td>
                    <td>Rare</td>
                    <td>15</td>
                    <td>+7</td>
                </tr>
                <tr>
                    <td>5th</td>
                    <td>Rare</td>
                    <td>17</td>
                    <td>+9</td>
                </tr>
                <tr>
                    <td>6th</td>
                    <td>Very rare</td>
                    <td>17</td>
                    <td>+9</td>
                </tr>
                <tr>
                    <td>7th</td>
                    <td>Very rare</td>
                    <td>18</td>
                    <td>+10</td>
                </tr>
                <tr>
                    <td>8th</td>
                    <td>Very rare</td>
                    <td>18</td>
                    <td>+10</td>
                </tr>
                <tr>
                    <td>9th</td>
                    <td>Legendary</td>
                    <td>19</td>
                    <td>+11</td>
                </tr>
            </table>
        </p>
        <p>
            A wizard spell on a spell scroll can be copied just as spells in spellbooks can be copied. When a spell is copied from a spell scroll, the copier must succeed on an Intelligence (Arcana) check with a DC equal to 10 + the spell's level. If the check succeeds, the spell is successfully copied. Whether the check succeeds or fails, the spell scroll is destroyed.
        </p>
    `;

    static #sortOptions(array, sortField) {
        function sortByProperty(item1, item2) {
            if (item1[sortField] < item2[sortField]) {
                return -1;
            }
            if (item1[sortField] > item2[sortField]) {
                return 1;
            }
            return 0;
        }
        array.sort(sortByProperty);
        return array;
    }

    static #getSaveDc(level) {
        let dc = 13;
        if (level >= 3) {
            dc = 15;
        }
        if (level >= 5) {
            dc = 17;
        }
        if (level >= 7) {
            dc = 18;
        }
        if (level >= 9) {
            dc = 19;
        }
        return dc;
    }

    static #getAttackBonus(level) {
        let bonus = 5;
        if (level >= 3) {
            bonus = 7;
        }
        if (level >= 5) {
            bonus = 9;
        }
        if (level >= 7) {
            bonus = 10;
        }
        if (level >= 9) {
            bonus = 11;
        }
        return bonus;
    }

}
