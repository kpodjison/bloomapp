import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import axios from "axios";
import authReducer, { setUsers } from "@/redux/features/auth/authSlice";
import DashHome from "@/app/(auth)/dashboard/DashHome"; 
import "@testing-library/jest-dom";


jest.mock("@/components/UserCard", () => ({ user }) => (
  <div data-testid="user-card">{user.name}</div>
));

jest.mock("@/components/GlobalLoader", () => () => <div>Loading...</div>);

jest.mock("axios");

const mockUsers = [
  { id: 1, name: "Leanne Graham" },
  { id: 2, name: "Ervin Howell" },
  { id: 3, name: "Clementine Bauch" },
];

describe("DashHome", () => {
  let store;

  beforeEach(() => {
    store = configureStore({ reducer: { auth: authReducer } });
    store.dispatch(setUsers(mockUsers));
  });

  test("filters the list as user types", async () => {
    axios.get.mockResolvedValue({ data: mockUsers });

    render(
      <Provider store={store}>
        <DashHome />
      </Provider>
    );

    const input = await screen.findByPlaceholderText("Search users");

    await userEvent.type(input, "Leanne");

    const visibleUsers = screen.getAllByTestId("user-card");
    expect(visibleUsers).toHaveLength(1);
    expect(screen.getByText("Leanne Graham")).toBeInTheDocument();
  });
});
