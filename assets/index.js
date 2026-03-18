function collectElements(classNames) {
  var result = [];
  var items = document.getElementsByTagName("*");
  var i;
  var j;

  for (i = 0; i < classNames.length; i++) {
    for (j = 0; j < items.length; j++) {
      if ((" " + items[j].className + " ").indexOf(" " + classNames[i] + " ") !== -1) {
        result[result.length] = items[j];
      }
    }
  }

  return result;
}

function resetCardHeights(cards) {
  var i;

  for (i = 0; i < cards.length; i++) {
    cards[i].style.height = "auto";
  }
}

function equalizeCardHeights() {
  var cards = collectElements(["download-card", "feature-card", "info-card"]);
  var rowTop = null;
  var rowCards = [];
  var rowHeight = 0;
  var i;
  var height;

  function applyRowHeight() {
    var index;

    for (index = 0; index < rowCards.length; index++) {
      rowCards[index].style.height = rowHeight + "px";
    }
  }

  resetCardHeights(cards);

  if (!cards.length) {
    return;
  }

  for (i = 0; i < cards.length; i++) {
    if (rowTop === null || cards[i].offsetTop === rowTop) {
      rowTop = cards[i].offsetTop;
      rowCards[rowCards.length] = cards[i];
      height = cards[i].offsetHeight;
      if (height > rowHeight) {
        rowHeight = height;
      }
    } else {
      applyRowHeight();
      rowTop = cards[i].offsetTop;
      rowCards = [cards[i]];
      rowHeight = cards[i].offsetHeight;
    }
  }

  applyRowHeight();
}

function bindEvent(target, eventName, handler) {
  if (target.addEventListener) {
    target.addEventListener(eventName, handler, false);
  } else if (target.attachEvent) {
    target.attachEvent("on" + eventName, handler);
  }
}

bindEvent(window, "load", equalizeCardHeights);
bindEvent(window, "resize", equalizeCardHeights);
