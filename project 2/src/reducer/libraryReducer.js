const libraryReducer = (state, action) => {
  switch (action.type) {
    case "ADD_COMIC":
      return {
        ...state,
        comics: [
          ...state.comics,
          {
            id: Date.now(),
            title: action.payload.title,
            series: action.payload.series,
            author: action.payload.author,
            totalCopies: action.payload.totalCopies,
            availableCopies: action.payload.totalCopies,
            price: 100,
            borrowedCount: 0
          }
        ]
      };

    case "BORROW_COMIC": {
      const exists = state.borrowed.find(
        (b) => b.id === action.payload.id
      );

      return {
        ...state,
        comics: state.comics.map((comic) =>
          comic.id === action.payload.id && comic.availableCopies > 0
            ? {
                ...comic,
                availableCopies: comic.availableCopies - 1,
                borrowedCount: comic.borrowedCount + 1
              }
            : comic
        ),
        borrowed: exists
          ? state.borrowed.map((b) =>
              b.id === action.payload.id
                ? { ...b, quantityBorrowed: b.quantityBorrowed + 1 }
                : b
            )
          : [
              ...state.borrowed,
              {
                id: action.payload.id,
                title: action.payload.title,
                quantityBorrowed: 1
              }
            ]
      };
    }

    case "RETURN_COMIC": {
      const borrowedItem = state.borrowed.find(
        (b) => b.id === action.payload.id
      );

      if (!borrowedItem) return state;

      return {
        ...state,
        comics: state.comics.map((comic) =>
          comic.id === action.payload.id
            ? {
                ...comic,
                availableCopies: comic.availableCopies + 1,
                borrowedCount: comic.borrowedCount - 1
              }
            : comic
        ),
        borrowed:
          borrowedItem.quantityBorrowed === 1
            ? state.borrowed.filter((b) => b.id !== action.payload.id)
            : state.borrowed.map((b) =>
                b.id === action.payload.id
                  ? { ...b, quantityBorrowed: b.quantityBorrowed - 1 }
                  : b
              )
      };
    }

    case "REMOVE_COMIC":
      return {
        ...state,
        comics: state.comics.filter(
          (comic) => comic.id !== action.payload
        ),
        borrowed: state.borrowed.filter(
          (b) => b.id !== action.payload
        )
      };

    default:
      return state;
  }
};

export default libraryReducer;
