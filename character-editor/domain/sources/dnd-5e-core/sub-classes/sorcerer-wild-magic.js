
export class SorcererWildMagic {

    static get name() {
        return "sorcerer-wild-magic";
    }

    static get title() {
        return "Wild Magic";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/sorcerer-wild-magic.html";
    }

    static get className() {
        return "sorcerer";
    }

    static getSelections(character, classIndex) {
        return [];
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {

    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "sorcerer").level);

        // Wild Magic Surge
        if (level >= 1) {
            const surgeHtml = `
                <p>
                    Your spellcasting can unleash surges of untamed magic. Once per turn, the DM can have you roll a d20 immediately after you cast a sorcerer spell of 1st level or higher. If you roll a 1, roll on the Wild Magic Surge supplemental material table to create a magical effect. If that effect is a spell, it is too wild to be affected by your Metamagic, and if it normally requires concentration, it doesn't require concentration in this case; the spell lasts for its full duration.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${SorcererWildMagic.name}-surge`, "Wild Magic Surge", surgeHtml));
            const surgeSupplementHtml = `
                <p>
                    <div style="display:flex;gap:10px;font-family: Calibri, sans-serif;">
                        <div style="flex:1;">
                            <table>
                                <caption>Wild Magic Surge</caption>
                                <tr>
                                    <th>d100</th>
                                    <th>Effect</th>
                                </tr>
                                <tr>
                                    <td class="no-wrap">01-02</td>
                                    <td>Roll on this table at the start of each of your turns for the next minute, ignoring this result on subsequent rolls.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">03-04</td>
                                    <td>For the next minute, you can see any invisible creature if you have line of sight to it.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">05-06</td>
                                    <td>A modron chosen and controlled by the DM appears in an unoccupied space within 5 feet of you, then disappears 1 minute later.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">07-08</td>
                                    <td>You cast Fireball as a 3rd-level spell centered on yourself.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">09-10</td>
                                    <td>You cast Magic Missile as a 5th-level spell.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">11-12</td>
                                    <td>Roll a d10. Your height changes by a number of inches equal to the roll. If the roll is odd, you shrink. If the roll is even, you grow.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">13-14</td>
                                    <td>You cast Confusion centered on yourself.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">15-16</td>
                                    <td>For the next minute, you regain 5 hit points at the start of each of your turns.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">17-18</td>
                                    <td>You grow a long beard made of feathers that remains until you sneeze, at which point the feathers explode out from your face.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">19-20</td>
                                    <td>You cast Grease centered on yourself.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">21-22</td>
                                    <td>Creatures have disadvantage on saving throws against the next spell you cast in the next minute that involves a saving throw.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">23-24</td>
                                    <td>Your skin turns a vibrant shade of blue. A Remove Curse spell can end this effect.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">25-26</td>
                                    <td>An eye appears on your forehead for the next minute. During that time, you have advantage on Wisdom (Perception) checks that rely on sight.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">27-28</td>
                                    <td>For the next minute, all your spells with a casting time of 1 action have a casting time of 1 bonus action.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">29-30</td>
                                    <td>You teleport up to 60 feet to an unoccupied space of your choice that you can see.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">31-32</td>
                                    <td>You are transported to the Astral Plane until the end of your next turn, after which time you return to the space you previously occupied or the nearest unoccupied space if that space is occupied.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">33-34</td>
                                    <td>Maximize the damage of the next damaging spell you cast within the next minute.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">35-36</td>
                                    <td>Roll a d10. Your age changes by a number of years equal to the roll. If the roll is odd, you get younger (minimum 1 year old). If the roll is even, you get older.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">37-38</td>
                                    <td>1d6 flumphs controlled by the DM appear in unoccupied spaces within 60 feet of you and are frightened of you. They vanish after 1 minute.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">39-40</td>
                                    <td>You regain 2d10 hit points.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">41-42</td>
                                    <td>You turn into a potted plant until the start of your next turn. While a plant, you are incapacitated and have vulnerability to all damage. If you drop to 0 hit points, your pot breaks, and your form reverts.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">43-44</td>
                                    <td>For the next minute, you can teleport up to 20 feet as a bonus action on each of your turns.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">45-46</td>
                                    <td>You cast Levitate on yourself.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">47-48</td>
                                    <td>A unicorn controlled by the DM appears in a space within 5 feet of you, then disappears 1 minute later.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">49-50</td>
                                    <td>You can't speak for the next minute. Whenever you try, pink bubbles float out of your mouth.</td>
                                </tr>
                            </table>
                        </div>
                        <div style="flex:1;">
                            <table>
                                <caption>Wild Magic Surge (continued)</caption>
                                <tr>
                                    <th>d100</th>
                                    <th>Effect</th>
                                </tr>
                                <tr>
                                    <td class="no-wrap">51-52</td>
                                    <td>A spectral shield hovers near you for the next minute, granting you a +2 bonus to AC and immunity to Magic Missile.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">53-54</td>
                                    <td>You are immune to being intoxicated by alcohol for the next 5d6 days.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">55-56</td>
                                    <td>Your hair falls out but grows back within 24 hours.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">57-58</td>
                                    <td>For the next minute, any flammable object you touch that isn't being worn or carried by another creature bursts into flame.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">59-60</td>
                                    <td>You regain your lowest-level expended spell slot.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">61-62</td>
                                    <td>For the next minute, you must shout when you speak.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">63-64</td>
                                    <td>You cast Fog Cloud centered on yourself.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">65-66</td>
                                    <td>Up to three creatures you choose within 30 feet of you take 4d10 lightning damage.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">67-68</td>
                                    <td>You are frightened by the nearest creature until the end of your next turn.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">69-70</td>
                                    <td>Each creature within 30 feet of you becomes invisible for the next minute. The invisibility ends on a creature when it attacks or casts a spell.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">71-72</td>
                                    <td>You gain resistance to all damage for the next minute.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">73-74</td>
                                    <td>A random creature within 60 feet of you becomes poisoned for 1d4 hours.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">75-76</td>
                                    <td>You glow with bright light in a 30-foot radius for the next minute. Any creature that ends its turn within 5 feet of you is blinded until the end of its next turn.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">77-78</td>
                                    <td>You cast Polymorph on yourself. If you fail the saving throw, you turn into a sheep for the spell's duration.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">79-80</td>
                                    <td>Illusory butterflies and flower petals flutter in the air within 10 feet of you for the next minute.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">81-82</td>
                                    <td>You can take one additional action immediately.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">83-84</td>
                                    <td>Each creature within 30 feet of you takes 1d10 necrotic damage. You regain hit points equal to the sum of the necrotic damage dealt.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">85-86</td>
                                    <td>You cast Mirror Image.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">87-88</td>
                                    <td>You cast Fly on a random creature within 60 feet of you.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">89-90</td>
                                    <td>You become invisible for the next minute. During that time, other creatures can't hear you. The invisibility ends if you attack or cast a spell.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">91-92</td>
                                    <td>If you die within the next minute, you immediately come back to life as if by the Reincarnate spell.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">93-94</td>
                                    <td>Your size increases by one size category for the next minute.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">95-96</td>
                                    <td>You and all creatures within 30 feet of you gain vulnerability to piercing damage for the next minute.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">97-98</td>
                                    <td>You are surrounded by faint, ethereal music for the next minute.</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">99-00</td>
                                    <td>You regain all expended sorcery points.</td>
                                </tr>
                            </table>
                        </div>
                    </div>
                </p>
            `;
            const surgeSupplement = character.getFeatureCard(`${SorcererWildMagic.name}-surge-supplement`, "Wild Magic Surge Table", surgeSupplementHtml);
            surgeSupplement.isSupplement = true;
            tempFeatures.push(surgeSupplement);
        }

        // Tides of Chaos
        if (level >= 1) {
            const tidesOfChaosHtml = `
                <p>
                    You can manipulate the forces of chance and chaos to gain advantage on one attack roll, ability check, or saving throw. Once you do so, you must finish a long rest before you can use this feature again.
                </p>
                <p>
                    Any time before you regain the use of this feature, the DM can have you roll on the Wild Magic Surge table immediately after you cast a sorcerer spell of 1st level or higher. You then regain the use of this feature.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${SorcererWildMagic.name}-tides-of-chaos`, "Tides of Chaos", tidesOfChaosHtml));
        }

        // Bend Luck
        if (level >= 6) {
            const bendLuckHtml = `
                <p>
                    You have the ability to twist fate using your wild magic. When another creature you can see makes an attack roll, an ability check, or a saving throw, you can use your reaction and spend 2 sorcery points to roll 1d4 and apply the number rolled as a bonus or penalty (your choice) to the creature's roll. You can do so after the creature rolls but before any effects of the roll occur.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${SorcererWildMagic.name}-bend-luck`, "Bend Luck", bendLuckHtml));
        }

        // Controlled Chaos
        if (level >= 14) {
            const controlledChaosHtml = `
                <p>
                    You gain a modicum of control over the surges of your wild magic. Whenever you roll on the Wild Magic Surge table, you can roll twice and use either number.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${SorcererWildMagic.name}-controlled-chaos`, "Controlled Chaos", controlledChaosHtml));
        }

        // Spell Bombardment
        if (level >= 18) {
            const spellBombardmentHtml = `
                <p>
                    The harmful energy of your spells intensifies. When you roll damage for a spell and roll the highest number possible on any of the dice, choose one of those dice, roll it again and add that roll to the damage. You can use the feature only once per turn.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${SorcererWildMagic.name}-spell-bombardment`, "Spell Bombardment", spellBombardmentHtml));
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = SorcererWildMagic.name;
            feature.cardSource = SorcererWildMagic.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }
}
