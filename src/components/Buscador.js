import React, { Component } from "react";
import Global from "../Global";
import Jugadores from "./Jugadores";
import axios from "axios";
export default class Buscador extends Component {
  cajanombre = React.createRef();
  cajaid = React.createRef();

  urlEquipos = Global.urlEquipos;

  state = {
    equipos: [],
    nombre: null,
    equipo: null
  };

  loadEquiposSelect = () => {
    axios.get(this.urlEquipos).then((response) => {
      this.setState({
        equipos: response.data,
      });
    });
  };

  componentDidMount = () => {
    this.loadEquiposSelect();
  };

    buscarJugadorNombre = (event) => {
        event.preventDefault();
        this.setState({
            nombre: this.cajanombre.current.value,
            equipo: null
        })
    }
    buscarJugadorEquipo = (event) => {
        event.preventDefault();
        this.setState({
            nombre: null,
            equipo: parseInt(this.cajaid.current.value)
        })
    }

  render() {
    return (
      <div style={{ margin: "5em" }}>
        <h1 style={{ color: "blue" }}>Buscador jugadores</h1>
        <form>
          <label>Nombre de jugador: </label>
          <input type="text" ref={this.cajanombre} />
          <button onClick={this.buscarJugadorNombre}>
            Buscar jugadores nombre
          </button>
        </form>
        <form>
          <label>Seleccione equipo: </label>
          <select ref={this.cajaid}>
            {this.state.equipos.map((equipo, index) => {
              return (
                <option key={index} value={equipo.idEquipo}>
                  {equipo.nombre}
                </option>
              );
            })}
          </select>
          <button onClick={this.buscarJugadorEquipo}>
            Buscar jugadores equipo
          </button>
        </form>
        {
            this.state.nombre && 
            (<Jugadores nombre={this.state.nombre}/>)
        }
        {
            this.state.equipo && 
            (<Jugadores equipo={this.state.equipo}/>)
        }
      </div>
    );
  }
}
