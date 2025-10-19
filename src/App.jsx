import ShoppingList from "./components/ShoppingList";
import ProductList from "./components/ProductList";
import MenuCategories from "./components/MenuCategories";
import BookList from "./components/BookList";
import AnimalFilter from "./components/AnimalFilter";
import StudentGroups from "./components/StudentGroups";
import MessageList from "./components/MessageList";
import "./App.css";

function Section({ title, children }) {
  return (
    <section className="section" >
      <h3 className="section-title">{title}</h3>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <div className="app-container p-6 space-y-4">
      <Section title="Exercise 1: Shopping List">
        <ShoppingList />
      </Section>

      <Section title="Exercise 2: Product List">
        <ProductList />
      </Section>

      <Section title="Exercise 3: Menu Categories">
        <MenuCategories />
      </Section>

      <Section title="Exercise 4: Book List">
        <BookList />
      </Section>

      <Section title="Exercise 5: Animal Filter">
        <AnimalFilter />
      </Section>

      <Section title="Exercise 6: Student Groups">
        <StudentGroups />
      </Section>

      <Section title="Exercise 7: Message List">
        <MessageList />
      </Section>
    </div>
  );
}
