const { useState, useRef, useEffect, forwardRef } = React;

const Form = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!name.trim()) newErrors.name = "Имя не должно быть пустым";
    if (password.length < 6) newErrors.password = "Пароль должен содержать минимум 6 символов";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Имя:", name);
      console.log("Пароль:", password);
      setName("");
      setPassword("");
    }
  };

  return (
    <div className="section">
      <h2>Форма с валидацией</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Имя:
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        {errors.name && <div className="error">{errors.name}</div>}

        <label>
          Пароль:
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {errors.password && <div className="error">{errors.password}</div>}

        <button type="submit">Отправить</button>
      </form>
    </div>
  );
};

const RenderCounter = () => {
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <div className="section">
      <h2>Render Counter</h2>
      <p>Количество ререндеров: {renderCount.current}</p>
    </div>
  );
};

const CustomButton = forwardRef((props, ref) => {
  useEffect(() => {
    if (ref && ref.current) {
      ref.current.focus();
    }
  }, [ref]);

  return (
    <button ref={ref}>
      Я кнопка с фокусом при монтировании
    </button>
  );
});

const App = () => {
  const buttonRef = useRef(null);

  return (
    <div>
      <Form />
      <RenderCounter />
      <div className="section">
        <h2>Custom Button</h2>
        <CustomButton ref={buttonRef} />
      </div>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
