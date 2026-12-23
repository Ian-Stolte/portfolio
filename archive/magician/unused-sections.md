Sections cut from engineering.md


<!-- Level generation steps (from "Procedural room generation") -->

1. Start by filling the whole grid with tiles.
2. Pick a random starting point and direction.
3. Erase a square based on our 'brush size', and then move in the current direction and repeat.
4. At each step, there's a random chance we switch direction. If we hit the edge of the map, we reverse direction.
5. After a set number of steps, look for any blocks with only 1 neighbor—i.e hanging blocks—and erase them.
6. Then place spikes, finding all runs of 3+ adjacent blocks and spawning spikes on a set percent of them.
7. Finally, look for open spaces (blocks with 0 neighbors) and spawn enemies and the player in these spots.


<!-- Enemy behavior -->

{% accordion "Enemy behavior and pathfinding" %}

Enemies use A* pathfinding, attempt to maintain a goal distance from the player.

{% endaccordion %}


<!-- Additional content -->

---

## Additional Content

{% video "Magician Draft", "small" %}

*Early prototype*

{% video "Magician Draft 2", "small" %}

*In-progress demo*
