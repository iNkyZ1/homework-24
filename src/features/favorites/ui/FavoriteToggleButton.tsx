import { observer } from "mobx-react-lite";

import { useRootStore } from "src/app/providers/RootStoreProvider";

interface FavoriteToggleButtonProps {
  contactId: string;
}

export const FavoriteToggleButton = observer<FavoriteToggleButtonProps>(
  ({ contactId }) => {
    const { favorites } = useRootStore();

    const isFavorite = favorites.isFavorite(contactId);

    const onClick = () => {
      favorites.toggle(contactId);
    };

    return (
      <button type="button" onClick={onClick}>
        {isFavorite ? "★" : "☆"}
      </button>
    );
  },
);
