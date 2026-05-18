function minLampsToCoverHouses(street) {
    let n = street.length;
    let lamps = 0;
    let i = 0;
    // Iterate over the street to cover all houses
    while (i < n) {
      if (street[i] === 'H') {
        // Try to find the nearest lamp to place to cover this house
        let placedLamp = false;
  
        // Check the next positions to see if we can place a lamp
        for (let j = i + 1; j < n; j++) {
          if (street[j] === 'L') {
            // Place the lamp at position j
            lamps++;
            // Skip over this lamp and the houses it covers
            i = j + 2; // Move i ahead to the house after the next one that the lamp covers
            placedLamp = true;
            break;
          }
        }
  
        // If no lamp can cover the current house, return -1 (impossible to cover all houses)
        if (!placedLamp) {
          return -1;
        }
      } else {
        // Move to the next house (or lamp, since lamps don't need to be covered)
        i++;
      }
    }
  
    return lamps;
  }
  


  // Example usage:
  let street = ['L', 'H', 'L', 'H', 'H',"L"];
  console.log(minLampsToCoverHouses(street));
  