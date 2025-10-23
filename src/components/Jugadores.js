import React, { Component } from 'react'
import Global from '../Global';
import axios from 'axios';
export default class Jugadores extends Component {

    urlJugadores = Global.urlJugadores;
    urlEquipos = Global.urlEquipos;

    state = {
        jugadores: []
    };

    loadJugadores = ()=>{
        if(this.props.nombre){
            let request = `buscarjugadores/${this.props.nombre}`;
            axios.get(this.urlJugadores + request).then((response) => {
            this.setState({
                jugadores: response.data,
            });
            });
        }
        if(this.props.equipo){
            let request = `jugadoresequipos/${parseInt(this.props.equipo)}`;
            axios.get(this.urlJugadores + request).then((response) => {
            this.setState({
                jugadores: response.data,
            });
            });
        }

    }

    componentDidMount = () => {
        this.loadJugadores()
    }
    componentDidUpdate = (oldProps) => {
        if(oldProps.nombre != this.props.nombre){
            this.loadJugadores()
        }
        if(oldProps.equipo != this.props.equipo){
            this.loadJugadores()
        }
    }

  render() {
    return (
        <table className="table table-info">
                    <thead>
                        <tr>
                        <th>Imagen</th>
                        <th>Nombre</th>
                        <th>Posición</th>
                        <th>Pais</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            this.state.jugadores.map((jugador, index)=>{
                                return(<tr key={index}>
                                            <td><img src={jugador.imagen} style={{width:"50px"}}/></td>
                                            <td>{jugador.nombre}</td>
                                            <td>{jugador.posicion}</td>
                                            <td>{jugador.pais}</td>
                                        </tr>)
                            })
                        }
                    </tbody>
                </table>
    )
  }
}
